-- Migration: v1.3.0 Integrasi WhatsApp GOWA
-- Aman: hanya menambah tabel/kolom, tidak menghapus data.

-- 1. Tambah peran Admin Sistem pada users.role
ALTER TABLE users
  MODIFY role ENUM('system_admin', 'admin', 'teacher_bk', 'teacher_wali', 'student') NOT NULL;

-- 2. Penyesuaian notification_logs
ALTER TABLE notification_logs
  ADD COLUMN notification_id INT NULL,
  ADD COLUMN priority ENUM('Sangat Parah', 'Tinggi') NULL,
  ADD COLUMN error_code VARCHAR(100) NULL;

-- 3. Penyesuaian notification_acknowledgements
ALTER TABLE notification_acknowledgements
  CHANGE notification_log_id notification_id INT NOT NULL,
  ADD COLUMN provider_message_id VARCHAR(255) NULL,
  ADD COLUMN acknowledgement_status VARCHAR(50) NULL;

-- 4. Tabel notification_queue
CREATE TABLE IF NOT EXISTS notification_queue (
  id INT AUTO_INCREMENT PRIMARY KEY,
  notification_id INT NOT NULL,
  teacher_id INT NOT NULL,
  priority ENUM('Sangat Parah', 'Tinggi') NOT NULL,
  queue_status ENUM('Queued', 'Processing', 'Sent', 'Failed', 'Pending Admin Approval', 'Cancelled') DEFAULT 'Queued',
  attempt_count INT DEFAULT 0,
  next_attempt_at DATETIME NULL,
  locked_by VARCHAR(100) NULL,
  locked_at DATETIME NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (notification_id) REFERENCES notification_logs(id) ON DELETE CASCADE,
  FOREIGN KEY (teacher_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 5. Tabel notification_attempts
CREATE TABLE IF NOT EXISTS notification_attempts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  queue_id INT NOT NULL,
  notification_id INT NOT NULL,
  attempt_number INT NOT NULL,
  attempted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  provider_message_id VARCHAR(255) NULL,
  result_status VARCHAR(50) NULL,
  is_status_uncertain BOOLEAN DEFAULT FALSE,
  error_code VARCHAR(100) NULL,
  error_message TEXT NULL,
  FOREIGN KEY (queue_id) REFERENCES notification_queue(id) ON DELETE CASCADE,
  FOREIGN KEY (notification_id) REFERENCES notification_logs(id) ON DELETE CASCADE
);

-- 6. Tabel notification_retry_approvals
CREATE TABLE IF NOT EXISTS notification_retry_approvals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  notification_id INT NOT NULL,
  requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  approval_status ENUM('Menunggu', 'Disetujui', 'Ditolak', 'Ditunda') DEFAULT 'Menunggu',
  decided_by INT NULL,
  decided_at DATETIME NULL,
  decision_reason TEXT NULL,
  FOREIGN KEY (notification_id) REFERENCES notification_logs(id) ON DELETE CASCADE,
  FOREIGN KEY (decided_by) REFERENCES users(id) ON DELETE SET NULL
);

-- 7. Tabel whatsapp_central_account
CREATE TABLE IF NOT EXISTS whatsapp_central_account (
  id INT AUTO_INCREMENT PRIMARY KEY,
  phone_number VARCHAR(20) NOT NULL,
  device_session_identifier VARCHAR(255) NULL,
  connection_status ENUM('Connected', 'Disconnected', 'Requires Re-login') DEFAULT 'Disconnected',
  last_connected_at DATETIME NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 8. Tabel audit_logs
CREATE TABLE IF NOT EXISTS audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  actor_id INT NOT NULL,
  actor_role VARCHAR(50) NOT NULL,
  action VARCHAR(255) NOT NULL,
  target_type VARCHAR(100) NULL,
  target_id INT NULL,
  reason TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (actor_id) REFERENCES users(id) ON DELETE CASCADE
);
