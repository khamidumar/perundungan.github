const express = require('express');
const crypto = require('crypto');
const axios = require('axios');

const app = express();
app.use(express.json());

const PORT = process.env.MOCK_GOWA_PORT || 8080;
const BACKEND_WEBHOOK = process.env.BACKEND_WEBHOOK_URL || 'http://localhost:5000/api/webhooks/whatsapp';
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || 'test_webhook_secret';

function sign(body) {
  return 'sha256=' + crypto.createHmac('sha256', WEBHOOK_SECRET).update(JSON.stringify(body)).digest('hex');
}

app.post('/api/send-message', (req, res) => {
  const { phone, message } = req.body;
  const messageId = `mock-${Date.now()}`;
  console.log(`[Mock GOWA] Mengirim pesan ke ${phone}: ${message.substring(0, 50)}...`);
  res.json({ message_id: messageId, status: 'sent' });
});

app.get('/api/status', (req, res) => {
  res.json({ connected: true, session: 'mock-session' });
});

// Endpoint untuk mensimulasikan balasan WhatsApp dari guru
app.post('/simulate/incoming', async (req, res) => {
  const { from, text } = req.body;
  const payload = {
    event: 'message_received',
    event_id: `evt-${Date.now()}`,
    from,
    text,
    message_id: `msg-${Date.now()}`,
    timestamp: new Date().toISOString()
  };
  try {
    await axios.post(BACKEND_WEBHOOK, payload, {
      headers: { 'X-Hub-Signature-256': sign(payload) }
    });
    res.json({ success: true, payload });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Endpoint untuk mensimulasikan status pengiriman
app.post('/simulate/status', async (req, res) => {
  const { message_id, status } = req.body;
  const payload = {
    event: 'message_status',
    event_id: `evt-${Date.now()}`,
    message_id,
    status,
    timestamp: new Date().toISOString()
  };
  try {
    await axios.post(BACKEND_WEBHOOK, payload, {
      headers: { 'X-Hub-Signature-256': sign(payload) }
    });
    res.json({ success: true, payload });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Mock GOWA server berjalan di port ${PORT}`);
});
