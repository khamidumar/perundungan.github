const db = require('../config/db');
const gowaHealthMonitor = require('../services/gowaHealthMonitor');
const notificationRetryApprovalService = require('../services/notificationRetryApprovalService');

exports.getWhatsAppStatus = async (req, res) => {
  try {
    const status = await gowaHealthMonitor.getStatus();
    res.json(status || { connection_status: 'Disconnected' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getQueue = async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT nq.*, nl.notification_level
       FROM notification_queue nq
       JOIN notification_logs nl ON nq.notification_id = nl.id
       ORDER BY FIELD(nq.priority, 'Sangat Parah', 'Tinggi'), nq.created_at ASC`
    );
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.approveRetry = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const result = await notificationRetryApprovalService.approve({
      notificationId: parseInt(id, 10),
      adminId: req.user.id,
      reason
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.rejectRetry = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const result = await notificationRetryApprovalService.reject({
      notificationId: parseInt(id, 10),
      adminId: req.user.id,
      reason
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deferRetry = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const result = await notificationRetryApprovalService.defer({
      notificationId: parseInt(id, 10),
      adminId: req.user.id,
      reason
    });
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
