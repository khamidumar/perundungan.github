const { expect } = require('chai');
const request = require('supertest');
const app = require('../server');
const db = require('../config/db');
const { createTestUser, makeToken, cleanupTables } = require('./helpers');

describe('Antrean & Eskalasi', () => {
  let studentToken, studentId, teacherId, periodId;

  beforeEach(async () => {
    await cleanupTables();
    const [school] = await db.query(`INSERT INTO schools (name) VALUES ('Sekolah Uji')`);
    const schoolId = school.insertId;
    const [cls] = await db.query(`INSERT INTO classes (school_id, name, grade_level) VALUES (?, '7A', 'SMP')`, [schoolId]);
    const classId = cls.insertId;

    teacherId = await createTestUser({ username: 'guru1', role: 'teacher_bk', school_id: schoolId, class_id: classId, phone_number: '628111' });
    studentId = await createTestUser({ username: 'siswa1', role: 'student', school_id: schoolId, class_id: classId });

    await db.query(
      `INSERT INTO teacher_assignments (school_id, teacher_id, class_id, assignment_role, is_active)
       VALUES (?, ?, ?, 'Guru BK', TRUE)`,
      [schoolId, teacherId, classId]
    );

    const [period] = await db.query(
      `INSERT INTO assessment_periods (school_id, period_name, start_date, end_date, is_active)
       VALUES (?, 'Periode Uji', NOW(), DATE_ADD(NOW(), INTERVAL 7 DAY), TRUE)`,
      [schoolId]
    );
    periodId = period.insertId;

    studentToken = makeToken({ id: studentId, username: 'siswa1', role: 'student', school_id: schoolId, class_id: classId });
  });

  it('Ringan tidak masuk antrean', async () => {
    const answers = [{ question_id: 1, score: 1 }];
    await request(app)
      .post('/api/assessments/submit')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ period_id: periodId, answers });

    const [rows] = await db.query(`SELECT COUNT(*) as c FROM notification_queue`);
    expect(rows[0].c).to.equal(0);
  });

  it('Sangat Parah masuk antrean dengan prioritas', async () => {
    // Need insert a question with category 'Korban' first in test DB
    const [q] = await db.query(`INSERT INTO questions (grade_cluster, category, question_text, question_type) VALUES ('SMP', 'Korban', 'Q1', 'skala')`);
    const qId = q.insertId;

    const answers = [{ question_id: qId, score: 20 }];
    await request(app)
      .post('/api/assessments/submit')
      .set('Authorization', `Bearer ${studentToken}`)
      .send({ period_id: periodId, answers });

    const [rows] = await db.query(`SELECT priority FROM notification_queue`);
    expect(rows.length).to.be.greaterThan(0);
    expect(rows[0].priority).to.equal('Sangat Parah');
  });
});
