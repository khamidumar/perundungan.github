const db = require('./config/db');
const jwt = require('jsonwebtoken');
const axios = require('axios');

(async () => {
  const [students] = await db.query(`SELECT id, school_id, class_id FROM users WHERE username = 'siswa_dummy'`);
  const student = students[0];
  const [periods] = await db.query(`SELECT id FROM assessment_periods WHERE school_id = ? LIMIT 1`, [student.school_id]);
  const periodId = periods[0].id;

  const token = jwt.sign({ id: student.id, username: 'siswa_dummy', role: 'student', school_id: student.school_id, class_id: student.class_id }, process.env.JWT_SECRET, { expiresIn: '1d' });

  console.log('Mengirim asesmen Sangat Parah (siswa dummy)...');
  const submitRes = await axios.post('http://localhost:5000/api/assessments/submit', {
    period_id: periodId,
    answers: [{ question_id: 1, score_victim: 20, score_bully: 20 }]
  }, { headers: { Authorization: `Bearer ${token}` } });
  console.log('Respons:', submitRes.data.message);

  console.log('Menunggu worker memproses (8 detik)...');
  await new Promise(r => setTimeout(r, 8000));

  const [queue] = await db.query(`SELECT queue_status FROM notification_queue`);
  const [logs] = await db.query(`SELECT delivery_status, whatsapp_message_id FROM notification_logs`);
  console.log('Antrean:', JSON.stringify(queue));
  console.log('Log:', JSON.stringify(logs));

  // Simulasi balasan konfirmasi dari guru
  const [notifs] = await db.query(`SELECT id FROM notification_logs LIMIT 1`);
  const notifId = notifs[0].id;
  console.log(`Mensimulasikan konfirmasi WhatsApp dari guru untuk notifikasi ${notifId}...`);
  try {
    const res = await axios.post('http://localhost:8080/simulate/incoming', {
      from: '6281319247634',
      text: `KONFIRMASI NTF-${notifId}`
    });
    console.log('Hasil konfirmasi:', res.data.success);
  } catch (e) {
    console.log('Gagal konfirmasi:', e.response?.data || e.message);
  }

  const [acks] = await db.query(`SELECT COUNT(*) as c FROM notification_acknowledgements WHERE notification_id = ?`, [notifId]);
  console.log('Jumlah catatan konfirmasi:', acks[0].c);

  process.exit(0);
})();
