const db = require('../config/db');

async function acknowledge({ notificationId, teacherId, source, providerMessageId = null }) {
  const conn = await db.getConnection();
  try {
    await conn.beginTransaction();

    // Cek apakah notifikasi ada dan milik guru tersebut
    const [notifs] = await conn.query(
      `SELECT * FROM notification_logs WHERE id = ? AND teacher_id = ?`,
      [notificationId, teacherId]
    );

    if (notifs.length === 0) {
      await conn.rollback();
      return { success: false, message: 'Notifikasi tidak ditemukan atau bukan kewenangan Anda' };
    }

    // Cek konfirmasi ganda (satu notifikasi satu penerima hanya satu catatan aktif)
    const [existing] = await conn.query(
      `SELECT id FROM notification_acknowledgements WHERE notification_id = ? AND teacher_id = ?`,
      [notificationId, teacherId]
    );

    if (existing.length > 0) {
      await conn.commit();
      return { success: true, message: 'Notifikasi sudah dikonfirmasi sebelumnya', alreadyAcknowledged: true };
    }

    await conn.query(
      `INSERT INTO notification_acknowledgements
        (notification_id, teacher_id, acknowledgement_source, status, provider_message_id, acknowledged_at)
       VALUES (?, ?, ?, 'Acknowledged', ?, NOW())`,
      [notificationId, teacherId, source, providerMessageId]
    );

    // Hapus/batalkan dari antrean jika masih mengantre
    await conn.query(
      `UPDATE notification_queue SET queue_status = 'Cancelled' WHERE notification_id = ? AND teacher_id = ? AND queue_status IN ('Queued', 'Pending Admin Approval')`,
      [notificationId, teacherId]
    );

    await conn.commit();
    return { success: true, message: 'Konfirmasi berhasil dicatat' };
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
}

async function acknowledgeFromWhatsApp({ senderPhone, messageText, providerMessageId }) {
  // Parsing format KONFIRMASI [KODE_REFERENSI]
  const match = messageText.trim().match(/^KONFIRMASI\s+(NTF-\d+)$/i);
  if (!match) {
    return { success: false, message: 'Format pesan konfirmasi salah. Gunakan KONFIRMASI [KODE_REFERENSI]' };
  }

  const refCode = match[1];
  const notificationId = parseInt(refCode.replace('NTF-', ''), 10);

  // Cari guru berdasarkan nomor telepon
  const [teachers] = await db.query(
    `SELECT id FROM users WHERE phone_number = ? AND role IN ('teacher_bk', 'teacher_wali')`,
    [senderPhone]
  );

  if (teachers.length === 0) {
    return { success: false, message: 'Nomor pengirim tidak terdaftar sebagai guru' };
  }

  const teacherId = teachers[0].id;
  return acknowledge({
    notificationId,
    teacherId,
    source: 'WhatsApp',
    providerMessageId
  });
}

module.exports = {
  acknowledge,
  acknowledgeFromWhatsApp
};
