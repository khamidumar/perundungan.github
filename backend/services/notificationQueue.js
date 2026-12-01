const db = require('../config/db');

async function enqueue({ notificationId, teacherId, priority }) {
  await db.query(
    `INSERT INTO notification_queue
      (notification_id, teacher_id, priority, queue_status, next_attempt_at)
     VALUES (?, ?, ?, 'Queued', NOW())`,
    [notificationId, teacherId, priority]
  );
}

async function fetchNext() {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();
    const [rows] = await conn.query(
      `SELECT * FROM notification_queue
       WHERE queue_status = 'Queued'
         AND (next_attempt_at IS NULL OR next_attempt_at <= NOW())
       ORDER BY FIELD(priority, 'Sangat Parah', 'Tinggi'), created_at ASC
       LIMIT 1
       FOR UPDATE`
    );

    if (rows.length === 0) {
      await conn.commit();
      return null;
    }

    const job = rows[0];
    await conn.query(
      `UPDATE notification_queue
       SET queue_status = 'Processing', locked_by = ?, locked_at = NOW()
       WHERE id = ?`,
      ['notification_worker', job.id]
    );
    await conn.commit();
    return job;
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}

async function markSent(jobId, notificationId, providerMessageId, attemptCount) {
  await db.query(
    `UPDATE notification_queue
     SET queue_status = 'Sent', attempt_count = ?, updated_at = NOW()
     WHERE id = ?`,
    [attemptCount, jobId]
  );
  await db.query(
    `UPDATE notification_logs
     SET delivery_status = 'Sent', whatsapp_message_id = ?, sent_at = NOW()
     WHERE id = ?`,
    [providerMessageId, notificationId]
  );
}

async function markFailedOrRetry(job, notificationId, attemptNumber, providerMessageId, errorMessage, maxAttempts) {
  await db.query(
    `INSERT INTO notification_attempts
      (queue_id, notification_id, attempt_number, provider_message_id, result_status, is_status_uncertain, error_message)
     VALUES (?, ?, ?, ?, 'Failed', TRUE, ?)`,
    [job.id, notificationId, attemptNumber, providerMessageId, errorMessage]
  );

  if (attemptNumber >= maxAttempts) {
    await db.query(
      `UPDATE notification_queue
       SET queue_status = 'Pending Admin Approval', attempt_count = ?, updated_at = NOW()
       WHERE id = ?`,
      [attemptNumber, job.id]
    );
    await db.query(
      `INSERT INTO notification_retry_approvals (notification_id, approval_status)
       VALUES (?, 'Menunggu')`,
      [notificationId]
    );
  } else {
    const delays = [0, 60000, 300000, 900000, 1800000];
    const delay = delays[attemptNumber] || 1800000;
    const nextAttempt = new Date(Date.now() + delay);
    await db.query(
      `UPDATE notification_queue
       SET queue_status = 'Queued', attempt_count = ?, next_attempt_at = ?, updated_at = NOW()
       WHERE id = ?`,
      [attemptNumber, nextAttempt, job.id]
    );
  }
}

async function cancel(jobId) {
  await db.query(
    `UPDATE notification_queue
     SET queue_status = 'Cancelled', updated_at = NOW()
     WHERE id = ?`,
    [jobId]
  );
}

module.exports = {
  enqueue,
  fetchNext,
  markSent,
  markFailedOrRetry,
  cancel
};
