const db = require('../config/db');

exports.getMessages = async (req, res) => {
  try {
    const userId = req.user.id;
    const [messages] = await db.query(
      `SELECT * FROM student_messages WHERE sender_id = ? OR receiver_id = ? ORDER BY sent_at ASC`,
      [userId, userId]
    );
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.sendMessage = async (req, res) => {
  try {
    const senderId = req.user.id;
    const senderRole = req.user.role === 'student' ? 'student' : 'teacher';
    const { receiver_id, message_text, assessment_id } = req.body;

    // Backend validation against sensitive keywords
    const sensitiveKeywords = ['skor', 'score', 'kategori', 'netral', 'korban', 'pelaku', 'ringan', 'tinggi', 'sangat parah'];
    const lowerText = message_text.toLowerCase();
    const hasSensitive = sensitiveKeywords.some(keyword => lowerText.includes(keyword));

    if (hasSensitive) {
      return res.status(400).json({ message: 'Pesan ditolak: Dilarang mengirim skor, kategori, atau tingkat keparahan melalui Pojok Dukungan.' });
    }

    await db.query(
      `INSERT INTO student_messages (assessment_id, sender_id, receiver_id, sender_role, message_text, is_sensitive) VALUES (?, ?, ?, ?, ?, ?)`,
      [assessment_id || null, senderId, receiver_id, senderRole, message_text, false]
    );

    res.status(201).json({ message: 'Pesan berhasil dikirim' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
