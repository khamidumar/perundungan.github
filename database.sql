-- Database: bullying_detection_db

CREATE DATABASE IF NOT EXISTS bullying_detection_db;
USE bullying_detection_db;

-- 1. Schools
CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Classes
CREATE TABLE classes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    school_id INT NOT NULL,
    name VARCHAR(50) NOT NULL,
    grade_level ENUM('SD', 'SMP', 'SMA', 'SMK') NOT NULL,
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE
);

-- 3. Users
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL, -- NIS for students
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    birth_date DATE,
    role ENUM('admin', 'teacher_bk', 'teacher_wali', 'student') NOT NULL,
    school_id INT,
    class_id INT,
    phone_number VARCHAR(20),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (school_id) REFERENCES schools(id),
    FOREIGN KEY (class_id) REFERENCES classes(id)
);

-- 4. Teacher Assignments
CREATE TABLE teacher_assignments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    school_id INT NOT NULL,
    teacher_id INT NOT NULL,
    class_id INT, -- Nullable for School-wide BK
    assignment_role ENUM('Guru BK', 'Wali Kelas') NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    start_date DATE,
    end_date DATE,
    FOREIGN KEY (school_id) REFERENCES schools(id),
    FOREIGN KEY (teacher_id) REFERENCES users(id),
    FOREIGN KEY (class_id) REFERENCES classes(id)
);

-- 5. Questions
CREATE TABLE questions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    grade_cluster ENUM('SD', 'SMP', 'SMA/SMK') NOT NULL,
    category ENUM('Netral', 'Korban', 'Pelaku') NOT NULL,
    question_text TEXT NOT NULL,
    question_type ENUM('pilihan_tunggal', 'pilihan_jamak', 'skala', 'frekuensi') NOT NULL,
    options JSON, -- Stores choices and scores
    is_active BOOLEAN DEFAULT TRUE
);

-- 6. Assessment Periods (Weekly)
CREATE TABLE assessment_periods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    school_id INT NOT NULL,
    period_name VARCHAR(100) NOT NULL,
    start_date DATETIME NOT NULL,
    end_date DATETIME NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (school_id) REFERENCES schools(id)
);

-- 7. Assessment Sessions
CREATE TABLE assessment_sessions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    period_id INT NOT NULL,
    status ENUM('Belum Dibuka', 'Tersedia', 'Sedang Berjalan', 'Sudah Selesai') DEFAULT 'Tersedia',
    started_at TIMESTAMP NULL,
    last_activity_at TIMESTAMP NULL,
    completed_at TIMESTAMP NULL,
    last_question_index INT DEFAULT 0,
    local_progress_data JSON, -- For offline/resume
    score_victim FLOAT DEFAULT 0,
    score_bully FLOAT DEFAULT 0,
    severity_level ENUM('Ringan', 'Tinggi', 'Sangat Parah') DEFAULT 'Ringan',
    FOREIGN KEY (student_id) REFERENCES users(id),
    FOREIGN KEY (period_id) REFERENCES assessment_periods(id)
);

-- 8. Student Messages (Pojok Dukungan)
CREATE TABLE student_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    assessment_id INT,
    sender_id INT NOT NULL,
    receiver_id INT NOT NULL,
    sender_role ENUM('teacher', 'student') NOT NULL,
    message_text TEXT NOT NULL,
    is_sensitive BOOLEAN DEFAULT FALSE,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP NULL,
    FOREIGN KEY (assessment_id) REFERENCES assessment_sessions(id),
    FOREIGN KEY (sender_id) REFERENCES users(id),
    FOREIGN KEY (receiver_id) REFERENCES users(id)
);

-- 9. Education Contents
CREATE TABLE education_contents (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content_type ENUM('artikel', 'video', 'info kontak') NOT NULL,
    content_body TEXT NOT NULL,
    target_grade_cluster ENUM('SD', 'SMP', 'SMA/SMK', 'semua') DEFAULT 'semua',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. Notification Logs
CREATE TABLE notification_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    assessment_id INT NOT NULL,
    teacher_id INT NOT NULL,
    notification_level ENUM('Tinggi', 'Sangat Parah') NOT NULL,
    whatsapp_message_id VARCHAR(255),
    delivery_status ENUM('Queued', 'Sent', 'Delivered', 'Read', 'Failed') DEFAULT 'Queued',
    error_message TEXT,
    sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    delivered_at TIMESTAMP NULL,
    read_at TIMESTAMP NULL,
    FOREIGN KEY (assessment_id) REFERENCES assessment_sessions(id),
    FOREIGN KEY (teacher_id) REFERENCES users(id)
);

-- 11. Notification Acknowledgements
CREATE TABLE notification_acknowledgements (
    id INT AUTO_INCREMENT PRIMARY KEY,
    notification_log_id INT NOT NULL,
    teacher_id INT NOT NULL,
    acknowledgement_source ENUM('WhatsApp', 'Dashboard') NOT NULL,
    status VARCHAR(50),
    acknowledged_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (notification_log_id) REFERENCES notification_logs(id),
    FOREIGN KEY (teacher_id) REFERENCES users(id)
);
