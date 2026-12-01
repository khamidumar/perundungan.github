const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

router.get('/whatsapp/status', authenticate, authorize('system_admin'), adminController.getWhatsAppStatus);
router.get('/whatsapp/antrean', authenticate, authorize('system_admin'), adminController.getQueue);
router.post('/whatsapp/persetujuan/:id/setujui', authenticate, authorize('system_admin'), adminController.approveRetry);
router.post('/whatsapp/persetujuan/:id/tolak', authenticate, authorize('system_admin'), adminController.rejectRetry);
router.post('/whatsapp/persetujuan/:id/tunda', authenticate, authorize('system_admin'), adminController.deferRetry);

module.exports = router;
