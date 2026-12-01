const db = require('../config/db');

async function resolveRecipients(studentId) {
  const [students] = await db.query(
    `SELECT school_id, class_id FROM users WHERE id = ?`,
    [studentId]
  );
  if (students.length === 0) return [];

  const { school_id, class_id } = students[0];

  const [assignments] = await db.query(
    `SELECT teacher_id, assignment_role, class_id
     FROM teacher_assignments
     WHERE school_id = ? AND is_active = TRUE`,
    [school_id]
  );

  const recipients = new Set();
  for (const a of assignments) {
    if (a.assignment_role === 'Wali Kelas') {
      if (a.class_id !== class_id) continue;
    } else if (a.assignment_role === 'Guru BK') {
      if (a.class_id !== null && a.class_id !== class_id) continue;
    } else {
      continue;
    }
    recipients.add(a.teacher_id);
  }

  return [...recipients];
}

module.exports = { resolveRecipients };
