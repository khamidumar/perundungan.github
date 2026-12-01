const db = require('../config/db');
const notificationQueue = require('./notificationQueue');

async function createNotification({ assessmentId, teacherId, level }) {
  const priority = level === 'Sangat Parah' ? 'Sangat Parah' : 'Tinggi';

  const [result] = await db.query(
    `INSERT INTO notification_logs
      (assessment_id, teacher_id, notification_level, priority, delivery_status)
     VALUES (?, ?, ?, ?, 'Queued')`,
    [assessmentId, teacherId, level, priority]
  );

  const notificationId = result.insertId;

  await notificationQueue.enqueue({
    notificationId,
    teacherId,
    priority
  });

  return notificationId;
}

module.exports = { createNotification };
