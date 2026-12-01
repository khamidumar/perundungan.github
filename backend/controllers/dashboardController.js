const db = require('../config/db');
const { filterStudentDTO, filterStudentAssessmentHistory } = require('../utils/dto');

exports.getStudentDashboard = async (req, res) => {
  try {
    const studentId = req.user.id;
    
    // Get student profile
    const [users] = await db.query(`SELECT id, username, full_name, role, school_id, class_id FROM users WHERE id = ?`, [studentId]);
    if (users.length === 0) return res.status(404).json({ message: 'User not found' });
    
    const student = users.value ? users.value : users[0];

    // Get assessment history (strictly filtered)
    const [history] = await db.query(
      `SELECT asess.id, ap.period_name, asess.completed_at, asess.status 
       FROM assessment_sessions asess 
       JOIN assessment_periods ap ON asess.period_id = ap.id 
       WHERE asess.student_id = ?`,
      [studentId]
    );

    // Get education contents
    const [education] = await db.query(`SELECT id, title, content_type, content_body FROM education_contents WHERE is_active = TRUE`);

    res.json({
      profile: filterStudentDTO(student),
      history: filterStudentAssessmentHistory(history),
      education
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getTeacherDashboard = async (req, res) => {
  try {
    const teacherId = req.user.id;
    // Get cases/assessments for classes under this teacher's assignment
    const [assignments] = await db.query(`SELECT class_id, assignment_role FROM teacher_assignments WHERE teacher_id = ? AND is_active = TRUE`, [teacherId]);
    
    res.json({
      teacherId,
      assignments,
      message: "Teacher dashboard monitoring data loaded successfully"
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAdminDashboard = async (req, res) => {
  try {
    const [schools] = await db.query(`SELECT COUNT(*) as total_schools FROM schools`);
    const [users] = await db.query(`SELECT COUNT(*) as total_users FROM users`);
    const [assessments] = await db.query(`SELECT COUNT(*) as total_assessments FROM assessment_sessions`);

    res.json({
      stats: {
        schools: schools[0].total_schools,
        users: users[0].total_users,
        assessments: assessments[0].total_assessments
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
