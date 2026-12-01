const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const webhookController = require('../controllers/webhookController');

const webhookLimiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
  message: 'Too many requests'
});

router.get('/whatsapp', webhookController.verifyWebhook);
router.post('/whatsapp', webhookLimiter, webhookController.handleWebhook);

module.exports = router;
