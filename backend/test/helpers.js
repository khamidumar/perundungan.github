const jwt = require('jsonwebtoken');
const db = require('../config/db');

async function createTestUser({ username, role, school_id = null, class_id = null, phone_number = null }) {
  const bcrypt = require('bcryptjs');
  const hashed = await bcrypt.hash('password123', 10);
  const [result] = await db.query(
    `INSERT INTO users (username, password, full_name, birth_date, role, school_id, class_id, phone_number)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [username, hashed, 'Test User', '2010-01-01', role, school_id, class_id, phone_number]
  );
  return result.insertId;
}

function makeToken(user) {
  return jwt.sign(
    { id: user.id, username: user.username, role: user.role, school_id: user.school_id, class_id: user.class_id },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  );
}

async function cleanupTables() {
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
}

module.exports = { createTestUser, makeToken, cleanupTables };
