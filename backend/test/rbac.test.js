const { expect } = require('chai');
const request = require('supertest');
const app = require('../server');
const { createTestUser, makeToken, cleanupTables } = require('./helpers');

describe('RBAC Admin Sistem', () => {
  let tokens = {};

  beforeEach(async () => {
    await cleanupTables();
    const adminId = await createTestUser({ username: 'sysadmin', role: 'system_admin' });
    const schoolAdminId = await createTestUser({ username: 'schooladmin', role: 'admin' });
    const bkId = await createTestUser({ username: 'bk', role: 'teacher_bk' });
    const studentId = await createTestUser({ username: 'siswa', role: 'student' });

    tokens.system_admin = makeToken({ id: adminId, username: 'sysadmin', role: 'system_admin' });
    tokens.admin = makeToken({ id: schoolAdminId, username: 'schooladmin', role: 'admin' });
    tokens.teacher_bk = makeToken({ id: bkId, username: 'bk', role: 'teacher_bk' });
    tokens.student = makeToken({ id: studentId, username: 'siswa', role: 'student' });
  });

  it('system_admin dapat mengakses status WhatsApp', async () => {
    const res = await request(app)
      .get('/api/admin/whatsapp/status')
      .set('Authorization', `Bearer ${tokens.system_admin}`);
    expect(res.status).to.not.equal(403);
  });

  for (const role of ['admin', 'teacher_bk', 'student']) {
    it(`${role} ditolak mengakses status WhatsApp`, async () => {
      const res = await request(app)
        .get('/api/admin/whatsapp/status')
        .set('Authorization', `Bearer ${tokens[role]}`);
      expect(res.status).to.equal(403);
    });
  }
});
