const db = require('../config/db');

async function approve({ notificationId, adminId, reason }) {
  await db.query(
    `UPDATE notification_retry_approvals
     SET approval_status = 'Disetujui', decided_by = ?, decided_at = NOW(), decision_reason = ?
     WHERE notification_id = ? AND approval_status = 'Menunggu'`,
    [adminId, reason || null, notificationId]
  );

  // Kembalikan ke antrean untuk retry
  await db.query(
    `UPDATE notification_queue
     SET queue_status = 'Queued', next_attempt_at = NOW(), updated_at = NOW()
     WHERE notification_id = ? AND queue_status = 'Pending Admin Approval'`,
    [notificationId]
  );

  await db.query(
    `INSERT INTO audit_logs (actor_id, actor_role, action, target_type, target_id, reason)
     VALUES (?, 'system_admin', 'approve_retry', 'notification', ?, ?)`,
    [adminId, notificationId, reason || null]
  );

  return { success: true, message: 'Pengiriman ulang disetujui' };
}

async function reject({ notificationId, adminId, reason }) {
  await db.query(
    `UPDATE notification_retry_approvals
     SET approval_status = 'Ditolak', decided_by = ?, decided_at = NOW(), decision_reason = ?
     WHERE notification_id = ? AND approval_status = 'Menunggu'`,
    [adminId, reason || null, notificationId]
  );

  await db.query(
    `UPDATE notification_queue
     SET queue_status = 'Cancelled', updated_at = NOW()
     WHERE notification_id = ? AND queue_status = 'Pending Admin Approval'`,
    [notificationId]
  );

  await db.query(
    `INSERT INTO audit_logs (actor_id, actor_role, action, target_type, target_id, reason)
     VALUES (?, 'system_admin', 'reject_retry', 'notification', ?, ?)`,
    [adminId, notificationId, reason || null]
  );

  return { success: true, message: 'Pengiriman ulang ditolak' };
}

async function defer({ notificationId, adminId, reason }) {
  await db.query(
    `UPDATE notification_retry_approvals
     SET approval_status = 'Ditunda', decided_by = ?, decided_at = NOW(), decision_reason = ?
     WHERE notification_id = ? AND approval_status = 'Menunggu'`,
    [adminId, reason || null, notificationId]
  );

  await db.query(
    `INSERT INTO audit_logs (actor_id, actor_role, action, target_type, target_id, reason)
     VALUES (?, 'system_admin', 'defer_retry', 'notification', ?, ?)`,
    [adminId, notificationId, reason || null]
  );

  return { success: true, message: 'Pengiriman ulang ditunda' };
}

module.exports = {
  approve,
  reject,
  defer
};
