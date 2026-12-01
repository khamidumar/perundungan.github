const db = require('../config/db');
const notificationAcknowledgementService = require('../services/notificationAcknowledgementService');

exports.getNotifications = async (req, res) => {
  try {
    const teacherId = req.user.id;
    const [notifications] = await db.query(
      `SELECT nl.*, u.full_name as student_name 
       FROM notification_logs nl
       JOIN assessment_sessions ass ON nl.assessment_id = ass.id
       JOIN users u ON ass.student_id = u.id
       WHERE nl.teacher_id = ?`,
      [teacherId]
    );
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.acknowledgeNotification = async (req, res) => {
  try {
    const teacherId = req.user.id;
    const { notification_id, source } = req.body;

    const result = await notificationAcknowledgementService.acknowledge({
      notificationId: notification_id,
      teacherId,
      source: source || 'Dashboard'
    });

    if (!result.success) {
      return res.status(400).json({ message: result.message });
    }

    res.json({ message: result.message, alreadyAcknowledged: result.alreadyAcknowledged || false });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
