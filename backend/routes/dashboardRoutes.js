const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

router.get('/student', authenticate, authorize('student'), dashboardController.getStudentDashboard);
router.get('/teacher', authenticate, authorize('teacher_bk', 'teacher_wali'), dashboardController.getTeacherDashboard);
router.get('/admin', authenticate, authorize('admin'), dashboardController.getAdminDashboard);

module.exports = router;
