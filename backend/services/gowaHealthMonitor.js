const db = require('../config/db');
const whatsappService = require('./whatsappService');

async function updateStatus(status) {
  const [rows] = await db.query(`SELECT id FROM whatsapp_central_account LIMIT 1`);
  if (rows.length === 0) {
    await db.query(
      `INSERT INTO whatsapp_central_account (phone_number, connection_status, last_connected_at)
       VALUES (?, ?, ?)`,
      [process.env.WHATSAPP_CENTRAL_NUMBER || '', status, status === 'Connected' ? new Date() : null]
    );
  } else {
    await db.query(
      `UPDATE whatsapp_central_account
       SET connection_status = ?, last_connected_at = ?, updated_at = NOW()
       WHERE id = ?`,
      [status, status === 'Connected' ? new Date() : null, rows[0].id]
    );
  }
}

async function getStatus() {
  const [rows] = await db.query(`SELECT * FROM whatsapp_central_account LIMIT 1`);
  return rows.length > 0 ? rows[0] : null;
}

async function checkConnection() {
  try {
    const status = await whatsappService.getStatus();
    const connStatus = (status && status.connected) ? 'Connected' : 'Disconnected';
    await updateStatus(connStatus);
    return connStatus;
  } catch (error) {
    await updateStatus('Disconnected');
    return 'Disconnected';
  }
}

module.exports = {
  updateStatus,
  getStatus,
  checkConnection
};
