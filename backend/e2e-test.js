const db = require('./config/db');
const jwt = require('jsonwebtoken');
const axios = require('axios');

(async () => {
  // cleanup
  await db.query('SET FOREIGN_KEY_CHECKS = 0');
  await db.query('DELETE FROM notification_attempts');
  await db.query('DELETE FROM notification_retry_approvals');
  await db.query('DELETE FROM notification_queue');
  await db.query('DELETE FROM notification_acknowledgements');
  await db.query('DELETE FROM notification_logs');
  await db.query('DELETE FROM assessment_sessions');
  await db.query('DELETE FROM assessment_periods');
  await db.query('DELETE FROM teacher_assignments');
  await db.query('DELETE FROM classes');
  await db.query('DELETE FROM schools');
  await db.query('DELETE FROM users');
  await db.query('SET FOREIGN_KEY_CHECKS = 1');

  const [school] = await db.query(`INSERT INTO schools (name) VALUES ('Sekolah E2E')`);
  const schoolId = school.insertId;
  const [cls] = await db.query(`INSERT INTO classes (school_id, name, grade_level) VALUES (?, '7A', 'SMP')`, [schoolId]);
  const classId = cls.insertId;
  const [teacher] = await db.query(`INSERT INTO users (username, password, full_name, birth_date, role, school_id, class_id, phone_number) VALUES ('guru_e2e', 'x', 'Guru E2E', '2000-01-01', 'teacher_bk', ?, ?, '628123')`, [schoolId, classId]);
  const teacherId = teacher.insertId;
  await db.query(`INSERT INTO teacher_assignments (school_id, teacher_id, class_id, assignment_role, is_active) VALUES (?, ?, ?, 'Guru BK', TRUE)`, [schoolId, teacherId, classId]);
  const [student] = await db.query(`INSERT INTO users (username, password, full_name, birth_date, role, school_id, class_id) VALUES ('siswa_e2e', 'x', 'Siswa E2E', '2010-01-01', 'student', ?, ?)`, [schoolId, classId]);
  const studentId = student.insertId;
  const [period] = await db.query(`INSERT INTO assessment_periods (school_id, period_name, start_date, end_date, is_active) VALUES (?, 'P E2E', NOW(), DATE_ADD(NOW(), INTERVAL 7 DAY), TRUE)`, [schoolId]);
  const periodId = period.insertId;

  const token = jwt.sign({ id: studentId, username: 'siswa_e2e', role: 'student', school_id: schoolId, class_id: classId }, process.env.JWT_SECRET, { expiresIn: '1d' });

  console.log('Mengirim asesmen Sangat Parah...');
  const submitRes = await axios.post('http://localhost:5000/api/assessments/submit', {
    period_id: periodId,
    answers: [{ question_id: 1, score_victim: 20, score_bully: 20 }]
  }, { headers: { Authorization: `Bearer ${token}` } });
  console.log('Respons submit:', submitRes.data.message);

  console.log('Menunggu worker memproses antrean (8 detik)...');
  await new Promise(r => setTimeout(r, 8000));

  const [queue] = await db.query(`SELECT queue_status FROM notification_queue`);
  console.log('Status antrean:', JSON.stringify(queue));

  const [logs] = await db.query(`SELECT delivery_status, whatsapp_message_id FROM notification_logs`);
  console.log('Status log notifikasi:', JSON.stringify(logs));

  process.exit(0);
})();
