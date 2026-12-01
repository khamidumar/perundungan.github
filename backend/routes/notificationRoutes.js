const express = require('express');
const router = express.Router();
const notificationController = require('../controllers/notificationController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

router.get('/', authenticate, authorize('teacher_bk', 'teacher_wali', 'admin'), notificationController.getNotifications);
router.post('/acknowledge', authenticate, authorize('teacher_bk', 'teacher_wali'), notificationController.acknowledgeNotification);

module.exports = router;
