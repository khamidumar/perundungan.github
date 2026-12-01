-- Dummy Data for bullying_detection_db
USE bullying_detection_db;

-- 1. Schools
INSERT INTO schools (name, address) VALUES 
('SD Negeri Harapan', 'Jl. Pendidikan No. 1, Jakarta'),
('SMP Negeri Maju', 'Jl. Ilmu No. 2, Bandung'),
('SMA Negeri Jaya', 'Jl. Cita No. 3, Surabaya');

-- 2. Classes
INSERT INTO classes (school_id, name, grade_level) VALUES 
(1, '3A', 'SD'), (1, '3B', 'SD'), (1, '4A', 'SD'),
(2, '7A', 'SMP'), (2, '7B', 'SMP'), (2, '8A', 'SMP'),
(3, '10A', 'SMA'), (3, '10B', 'SMA'), (3, '11A', 'SMA');

-- 3. Users (Admin, Teachers, Students)
-- Passwords are 'password123' hashed for teachers/admin. Students use birth_date.
INSERT INTO users (username, password, full_name, birth_date, role, school_id, class_id, phone_number) VALUES 
-- Admin
('admin1', '$2b$10$E9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3', 'Admin Sekolah', '1980-01-01', 'admin', 1, NULL, '628111111111'),
-- Teachers
('guru_bk1', '$2b$10$E9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3', 'Budi Santoso, S.Psi', '1985-05-15', 'teacher_bk', 1, NULL, '628222222222'),
('guru_wali1', '$2b$10$E9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3', 'Siti Aminah, S.Pd', '1990-08-20', 'teacher_wali', 1, 1, '628333333333'),
('guru_bk2', '$2b$10$E9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3', 'Agus Salim, S.Psi', '1982-02-10', 'teacher_bk', 2, NULL, '628444444444'),
('guru_wali2', '$2b$10$E9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3/9.1S3', 'Dewi Lestari, S.Pd', '1988-11-05', 'teacher_wali', 2, 4, '628555555555'),
-- Students (SD)
('2026001', 'dummy', 'Ahmad Fauzi', '2015-03-12', 'student', 1, 1, NULL),
('2026002', 'dummy', 'Bella Safira', '2015-07-22', 'student', 1, 1, NULL),
('2026003', 'dummy', 'Cahyo Nugroho', '2014-11-30', 'student', 1, 1, NULL),
('2026004', 'dummy', 'Dinda Ayu', '2015-01-15', 'student', 1, 2, NULL),
('2026005', 'dummy', 'Eka Pratama', '2014-09-09', 'student', 1, 2, NULL),
-- Students (SMP)
('2026006', 'dummy', 'Fajar Rahman', '2012-04-18', 'student', 2, 4, NULL),
('2026007', 'dummy', 'Gita Puspita', '2012-06-25', 'student', 2, 4, NULL),
('2026008', 'dummy', 'Hadi Prasetyo', '2011-12-11', 'student', 2, 5, NULL),
-- Students (SMA)
('2026009', 'dummy', 'Indah Lestari', '2009-02-14', 'student', 3, 7, NULL),
('2026010', 'dummy', 'Joko Widodo', '2009-05-30', 'student', 3, 7, NULL);

-- 4. Teacher Assignments
INSERT INTO teacher_assignments (school_id, teacher_id, class_id, assignment_role, is_active, start_date) VALUES 
(1, 2, NULL, 'Guru BK', TRUE, '2026-01-01'),
(1, 3, 1, 'Wali Kelas', TRUE, '2026-01-01'),
(2, 4, NULL, 'Guru BK', TRUE, '2026-01-01'),
(2, 5, 4, 'Wali Kelas', TRUE, '2026-01-01');

-- 5. Questions (Sample for SD)
INSERT INTO questions (grade_cluster, category, question_text, question_type, options) VALUES 
('SD', 'Korban', 'Apakah ada teman yang sering mengejekmu?', 'skala', '{"1":"Tidak Pernah","2":"Jarang","3":"Kadang-kadang","4":"Sering","5":"Selalu"}'),
('SD', 'Pelaku', 'Apakah kamu pernah mengejek temanmu?', 'skala', '{"1":"Tidak Pernah","2":"Jarang","3":"Kadang-kadang","4":"Sering","5":"Selalu"}'),
('SD', 'Netral', 'Apakah kamu merasa senang di sekolah?', 'skala', '{"1":"Sangat Tidak Senang","2":"Tidak Senang","3":"Biasa Saja","4":"Senang","5":"Sangat Senang"}');

-- 6. Assessment Periods
INSERT INTO assessment_periods (school_id, period_name, start_date, end_date, is_active) VALUES 
(1, 'Minggu 1 - November 2026', '2026-11-01 00:00:00', '2026-11-07 23:59:59', TRUE),
(2, 'Minggu 1 - November 2026', '2026-11-01 00:00:00', '2026-11-07 23:59:59', TRUE);

-- 7. Assessment Sessions (Simulated Results)
INSERT INTO assessment_sessions (student_id, period_id, status, completed_at, score_victim, score_bully, severity_level) VALUES 
(6, 2, 'Sudah Selesai', '2026-11-02 10:30:00', 12, 2, 'Tinggi'),
(7, 2, 'Sudah Selesai', '2026-11-02 11:15:00', 3, 1, 'Ringan'),
(8, 2, 'Sudah Selesai', '2026-11-03 09:00:00', 18, 0, 'Sangat Parah');

-- 8. Education Contents
INSERT INTO education_contents (title, content_type, content_body, target_grade_cluster) VALUES 
('Apa itu Bullying?', 'artikel', 'Bullying adalah tindakan agresif yang dilakukan berulang-ulang...', 'semua'),
('Cara Melaporkan', 'artikel', 'Jika kamu melihat temanmu dibully, laporkan ke Guru BK...', 'semua'),
('Nomor Darurat Sekolah', 'info kontak', 'Hubungi Guru BK di 0812-3456-7890', 'semua');

-- 9. Student Messages (Pojok Dukungan)
INSERT INTO student_messages (assessment_id, sender_id, receiver_id, sender_role, message_text) VALUES 
(1, 6, 4, 'student', 'Halo, saya merasa sedikit cemas akhir-akhir ini.'),
(1, 4, 6, 'teacher', 'Halo, tidak apa-apa. Mari kita bicarakan kapan saja kamu siap.');

-- 10. Notification Logs
INSERT INTO notification_logs (assessment_id, teacher_id, notification_level, whatsapp_message_id, delivery_status, sent_at) VALUES 
(1, 4, 'Tinggi', 'wa_msg_12345', 'Delivered', '2026-11-02 10:31:00'),
(3, 4, 'Sangat Parah', 'wa_msg_67890', 'Sent', '2026-11-03 09:01:00');

-- 11. Notification Acknowledgements
INSERT INTO notification_acknowledgements (notification_log_id, teacher_id, acknowledgement_source, status) VALUES 
(1, 4, 'Dashboard', 'Diterima');
