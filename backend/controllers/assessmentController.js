const db = require('../config/db');
const recipientResolver = require('../services/recipientResolver');
const notificationService = require('../services/notificationService');

exports.getQuestions = async (req, res) => {
  try {
    const studentId = req.user.id;
    // Get student's grade level through class
    const [studentRows] = await db.query(
      `SELECT c.grade_level FROM users u JOIN classes c ON u.class_id = c.id WHERE u.id = ?`,
      [studentId]
    );

    if (studentRows.length === 0) return res.status(404).json({ message: 'Student class not found' });
    
    let gradeCluster = studentRows[0].grade_level;
    if (gradeCluster === 'SMA' || gradeCluster === 'SMK') gradeCluster = 'SMA/SMK';

    const [questions] = await db.query(
      `SELECT id, category, question_text, question_type, options FROM questions WHERE grade_cluster = ? AND is_active = TRUE`,
      [gradeCluster]
    );

    res.json(questions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.submitAssessment = async (req, res) => {
  try {
    const studentId = req.user.id;
    const { period_id, answers } = req.body; // answers: [{question_id, score}]

    // Calculate score based on question category from DB
    let totalVictim = 0;
    let totalBully = 0;

    for (const a of answers) {
      const [qRows] = await db.query(`SELECT category FROM questions WHERE id = ?`, [a.question_id]);
      if (qRows.length > 0) {
        const cat = qRows[0].category;
        const score = parseInt(a.score || 0, 10);
        if (cat === 'Korban') {
          totalVictim += score;
        } else if (cat === 'Pelaku') {
          totalBully += score;
        }
      }
    }

    let severity = 'Ringan';
    if (totalVictim > 15 || totalBully > 15) severity = 'Sangat Parah';
    else if (totalVictim > 8 || totalBully > 8) severity = 'Tinggi';

    const [result] = await db.query(
      `INSERT INTO assessment_sessions (student_id, period_id, status, completed_at, score_victim, score_bully, severity_level) VALUES (?, ?, 'Sudah Selesai', NOW(), ?, ?, ?)`,
      [studentId, period_id, totalVictim, totalBully, severity]
    );

    const assessmentId = result.insertId;

    // Picu notifikasi WhatsApp untuk tingkat Tinggi dan Sangat Parah
    if (severity === 'Tinggi' || severity === 'Sangat Parah') {
      try {
        const recipients = await recipientResolver.resolveRecipients(studentId);
        for (const teacherId of recipients) {
          await notificationService.createNotification({
            assessmentId,
            teacherId,
            level: severity
          });
        }
      } catch (error) {
        console.error('Gagal memicu notifikasi:', error.message);
      }
    }

    // Universal & neutral response for all students
    res.json({
      message: '🌟 Terima kasih sudah berbagi hari ini! Jawabanmu sudah kami terima dengan aman.'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getStatus = async (req, res) => {
  try {
    const studentId = req.user.id;
    const [sessions] = await db.query(
      `SELECT * FROM assessment_sessions WHERE student_id = ? ORDER BY id DESC LIMIT 1`,
      [studentId]
    );
    if (sessions.length === 0) {
      return res.json({ status: 'Tersedia' });
    }
    res.json({ status: sessions[0].status, last_question_index: sessions[0].last_question_index });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
