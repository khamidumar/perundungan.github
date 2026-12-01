const { expect } = require('chai');
const request = require('supertest');
const app = require('../server');
const db = require('../config/db');
const { createTestUser, makeToken, cleanupTables } = require('./helpers');

describe('Privasi API Siswa', () => {
  let studentToken;

  beforeEach(async () => {
    await cleanupTables();
    const [school] = await db.query(`INSERT INTO schools (name) VALUES ('Sekolah Uji')`);
    const schoolId = school.insertId;
    const [cls] = await db.query(`INSERT INTO classes (school_id, name, grade_level) VALUES (?, '7A', 'SMP')`, [schoolId]);
    const classId = cls.insertId;
    const studentId = await createTestUser({ username: 'siswa1', role: 'student', school_id: schoolId, class_id: classId });
    studentToken = makeToken({ id: studentId, username: 'siswa1', role: 'student', school_id: schoolId, class_id: classId });
  });

  it('GET /api/assessments/questions tidak mengembalikan skor/kategori', async () => {
    const res = await request(app)
      .get('/api/assessments/questions')
      .set('Authorization', `Bearer ${studentToken}`);
    expect(res.status).to.equal(200);
    const body = JSON.stringify(res.body);
    expect(body).to.not.include('score_victim');
    expect(body).to.not.include('score_bully');
    expect(body).to.not.include('severity_level');
    expect(body).to.not.include('category');
  });

  it('GET /api/dashboards/student tidak mengembalikan skor/kategori', async () => {
    const res = await request(app)
      .get('/api/dashboards/student')
      .set('Authorization', `Bearer ${studentToken}`);
    expect(res.status).to.equal(200);
    const body = JSON.stringify(res.body);
    expect(body).to.not.include('score_victim');
    expect(body).to.not.include('score_bully');
    expect(body).to.not.include('severity_level');
    expect(body).to.not.include('category');
  });
});
