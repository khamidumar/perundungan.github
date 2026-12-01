const { verifySignature, isReplay, validatePayload } = require('../utils/webhookValidator');
const notificationAcknowledgementService = require('../services/notificationAcknowledgementService');
const gowaHealthMonitor = require('../services/gowaHealthMonitor');
const db = require('../config/db');

exports.verifyWebhook = (req, res) => {
  // GOWA tidak menggunakan challenge Meta; cukup respons 200
  res.status(200).send('OK');
};

exports.handleWebhook = async (req, res) => {
  try {
    const secret = process.env.WEBHOOK_SECRET;
    const signature = req.headers['x-hub-signature-256'] || req.headers['x-gowa-signature'];
    const rawBody = req.rawBody ? req.rawBody.toString() : JSON.stringify(req.body);

    if (!verifySignature(rawBody, signature, secret)) {
      await db.query(
        `INSERT INTO audit_logs (actor_id, actor_role, action, target_type, reason)
         VALUES (NULL, 'system', 'webhook_invalid_signature', 'webhook', 'Signature tidak valid')`
      ).catch(() => {});
      return res.status(401).send('Invalid signature');
    }

    const payload = req.body;
    const eventId = payload.event_id || payload.id || null;
    const timestamp = payload.timestamp || null;

    if (isReplay(eventId, timestamp)) {
      return res.status(200).send('EVENT_RECEIVED');
    }

    if (!validatePayload(payload)) {
      return res.status(400).send('Invalid payload');
    }

    const eventType = payload.event || payload.type;

    // Status pengiriman pesan
    if (eventType === 'message_status' || eventType === 'status') {
      const messageId = payload.message_id || payload.data?.message_id;
      const status = payload.status || payload.data?.status;
      if (messageId && status) {
        const normalized = String(status).toLowerCase();
        let dbStatus = 'Sent';
        if (normalized === 'delivered') dbStatus = 'Delivered';
        else if (normalized === 'read') dbStatus = 'Read';
        else if (normalized === 'failed') dbStatus = 'Failed';

        await db.query(
          `UPDATE notification_logs
           SET delivery_status = ?, delivered_at = CASE WHEN ? = 'Delivered' THEN NOW() ELSE delivered_at END, read_at = CASE WHEN ? = 'Read' THEN NOW() ELSE read_at END
           WHERE whatsapp_message_id = ?`,
          [dbStatus, dbStatus, dbStatus, messageId]
        );
      }
    }

    // Pesan masuk (balasan konfirmasi)
    if (eventType === 'message_received' || eventType === 'incoming_message') {
      const sender = payload.from || payload.sender || payload.data?.from;
      const text = payload.text || payload.message || payload.data?.text || '';
      const providerMessageId = payload.message_id || payload.data?.message_id || null;

      if (sender && text) {
        await notificationAcknowledgementService.acknowledgeFromWhatsApp({
          senderPhone: sender,
          messageText: text,
          providerMessageId
        });
      }
    }

    // Status koneksi GOWA
    if (eventType === 'connection_status' || eventType === 'connection') {
      const status = payload.status || payload.data?.status;
      if (status) {
        const normalized = String(status);
        let connStatus = 'Disconnected';
        if (normalized.toLowerCase().includes('connected')) connStatus = 'Connected';
        else if (normalized.toLowerCase().includes('login')) connStatus = 'Requires Re-login';
        await gowaHealthMonitor.updateStatus(connStatus);
      }
    }

    res.status(200).send('EVENT_RECEIVED');
  } catch (error) {
    console.error('Webhook error:', error.message);
    res.status(500).send('ERROR');
  }
};
