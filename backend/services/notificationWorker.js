const db = require('../config/db');
const notificationQueue = require('./notificationQueue');
const whatsappService = require('./whatsappService');
const whatsappTemplate = require('./whatsappTemplate');

const MAX_ATTEMPTS = parseInt(process.env.RETRY_ATTEMPTS || '5', 10);

async function processOne() {
  const job = await notificationQueue.fetchNext();
  if (!job) return false;

  const attemptNumber = (job.attempt_count || 0) + 1;

  // Jika guru sudah mengonfirmasi, batalkan pengiriman ulang
  const [acks] = await db.query(
    `SELECT id FROM notification_acknowledgements
     WHERE notification_id = ? AND teacher_id = ?
     LIMIT 1`,
    [job.notification_id, job.teacher_id]
  );

  if (acks.length > 0) {
    await notificationQueue.cancel(job.id);
    return true;
  }

  const [users] = await db.query(
    `SELECT phone_number FROM users WHERE id = ?`,
    [job.teacher_id]
  );
  const phoneNumber = users.length > 0 ? users[0].phone_number : null;

  const message = whatsappTemplate.build(job.notification_id);

  let providerMessageId = null;
  let errorMessage = null;
  let sent = false;

  if (phoneNumber) {
    try {
      const response = await whatsappService.sendMessage(phoneNumber, message);
      providerMessageId = response && (response.message_id || response.id || null);
      sent = true;
    } catch (error) {
      errorMessage = error.message;
    }
  } else {
    errorMessage = 'Nomor telepon penerima tidak tersedia';
  }

  if (sent) {
    await db.query(
      `INSERT INTO notification_attempts
        (queue_id, notification_id, attempt_number, provider_message_id, result_status, is_status_uncertain)
       VALUES (?, ?, ?, ?, 'Sent', FALSE)`,
      [job.id, job.notification_id, attemptNumber, providerMessageId]
    );
    await notificationQueue.markSent(
      job.id,
      job.notification_id,
      providerMessageId,
      attemptNumber
    );
  } else {
    await notificationQueue.markFailedOrRetry(
      job,
      job.notification_id,
      attemptNumber,
      providerMessageId,
      errorMessage,
      MAX_ATTEMPTS
    );
  }

  return true;
}

function start() {
  setInterval(async () => {
    try {
      await processOne();
    } catch (error) {
      console.error('Notification worker error:', error.message);
    }
  }, 5000);
}

module.exports = { processOne, start };
