const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

router.get('/trends', authenticate, authorize('teacher_bk', 'teacher_wali', 'admin', 'system_admin'), analyticsController.getTrends);
router.get('/export', authenticate, authorize('teacher_bk', 'teacher_wali', 'admin', 'system_admin'), analyticsController.exportCsv);

module.exports = router;
