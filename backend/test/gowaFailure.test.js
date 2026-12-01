const { expect } = require('chai');
const gowaProvider = require('../services/gowaProvider');
const notificationWorker = require('../services/notificationWorker');
const db = require('../config/db');

describe('Isolasi Kegagalan GOWA', () => {
  it('worker menangani kegagalan provider dan menjadwalkan retry', async () => {
    // Mock provider gagal
    gowaProvider.sendMessage = async () => { throw new Error('GOWA down'); };

    const [school] = await db.query(`INSERT INTO schools (name) VALUES ('Sekolah Uji')`);
    const schoolId = school.insertId;
    const [cls] = await db.query(`INSERT INTO classes (school_id, name, grade_level) VALUES (?, '7A', 'SMP')`, [schoolId]);
    const classId = cls.insertId;
    const teacherId = (await db.query(`INSERT INTO users (username, password, full_name, birth_date, role, school_id, class_id, phone_number) VALUES ('guru2', 'x', 'Guru', '2000-01-01', 'teacher_bk', ?, ?, '628222')`, [schoolId, classId]))[0].insertId;
    await db.query(`INSERT INTO teacher_assignments (school_id, teacher_id, class_id, assignment_role, is_active) VALUES (?, ?, ?, 'Guru BK', TRUE)`, [schoolId, teacherId, classId]);
    const [period] = await db.query(`INSERT INTO assessment_periods (school_id, period_name, start_date, end_date, is_active) VALUES (?, 'P', NOW(), DATE_ADD(NOW(), INTERVAL 7 DAY), TRUE)`, [schoolId]);
    const [session] = await db.query(`INSERT INTO assessment_sessions (student_id, period_id, status, completed_at) VALUES (?, ?, 'Sudah Selesai', NOW())`, [teacherId, period.insertId]);
    const [notif] = await db.query(`INSERT INTO notification_logs (assessment_id, teacher_id, notification_level, priority, delivery_status) VALUES (?, ?, 'Tinggi', 'Tinggi', 'Queued')`, [session.insertId, teacherId]);
    const notificationId = notif.insertId;
    await db.query(`INSERT INTO notification_queue (notification_id, teacher_id, priority, queue_status, next_attempt_at) VALUES (?, ?, 'Tinggi', 'Queued', NOW())`, [notificationId, teacherId]);

    const processed = await notificationWorker.processOne();
    expect(processed).to.equal(true);

    const [queue] = await db.query(`SELECT queue_status FROM notification_queue WHERE notification_id = ?`, [notificationId]);
    expect(['Queued', 'Pending Admin Approval']).to.include(queue[0].queue_status);
  });
});
