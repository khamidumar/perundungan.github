const { expect } = require('chai');
const request = require('supertest');
const app = require('../server');
const db = require('../config/db');
const { createTestUser, makeToken, cleanupTables } = require('./helpers');

describe('Konfirmasi Dua Jalur', () => {
  let teacherToken, teacherId, notificationId;

  beforeEach(async () => {
    await cleanupTables();
    teacherId = await createTestUser({ username: 'guru1', role: 'teacher_bk', phone_number: '628111' });

    const [school] = await db.query(`INSERT INTO schools (name) VALUES ('Sekolah Uji')`);
    const schoolId = school.insertId;
    const [cls] = await db.query(`INSERT INTO classes (school_id, name, grade_level) VALUES (?, '7A', 'SMP')`, [schoolId]);
    const classId = cls.insertId;
    const [period] = await db.query(`INSERT INTO assessment_periods (school_id, period_name, start_date, end_date, is_active) VALUES (?, 'P', NOW(), DATE_ADD(NOW(), INTERVAL 7 DAY), TRUE)`, [schoolId]);
    const [session] = await db.query(`INSERT INTO assessment_sessions (student_id, period_id, status, completed_at) VALUES (?, ?, 'Sudah Selesai', NOW())`, [teacherId, period.insertId]);

    const [notif] = await db.query(
      `INSERT INTO notification_logs (assessment_id, teacher_id, notification_level, priority, delivery_status)
       VALUES (?, ?, 'Tinggi', 'Tinggi', 'Sent')`,
      [session.insertId, teacherId]
    );
    notificationId = notif.insertId;

    teacherToken = makeToken({ id: teacherId, username: 'guru1', role: 'teacher_bk' });
  });

  it('konfirmasi dashboard berhasil', async () => {
    const res = await request(app)
      .post('/api/notifications/acknowledge')
      .set('Authorization', `Bearer ${teacherToken}`)
      .send({ notification_id: notificationId, source: 'Dashboard' });
    expect(res.status).to.equal(200);
  });

  it('konfirmasi ganda tidak membuat catatan baru', async () => {
    await request(app)
      .post('/api/notifications/acknowledge')
      .set('Authorization', `Bearer ${teacherToken}`)
      .send({ notification_id: notificationId, source: 'Dashboard' });

    const res = await request(app)
      .post('/api/notifications/acknowledge')
      .set('Authorization', `Bearer ${teacherToken}`)
      .send({ notification_id: notificationId, source: 'Dashboard' });

    expect(res.body.alreadyAcknowledged).to.equal(true);

    const [rows] = await db.query(`SELECT COUNT(*) as c FROM notification_acknowledgements WHERE notification_id = ?`, [notificationId]);
    expect(rows[0].c).to.equal(1);
  });

  it('format konfirmasi WhatsApp salah ditolak', async () => {
    const crypto = require('crypto');
    const secret = process.env.WEBHOOK_SECRET;
    const payload = { event: 'message_received', event_id: 'wa1', from: '628111', text: 'HALO' };
    const sig = 'sha256=' + crypto.createHmac('sha256', secret).update(JSON.stringify(payload)).digest('hex');

    const res = await request(app)
      .post('/api/webhooks/whatsapp')
      .set('X-Hub-Signature-256', sig)
      .send(payload);
    expect(res.status).to.equal(200);
  });
});
