const express = require('express');
const router = express.Router();
const assessmentController = require('../controllers/assessmentController');
const { authenticate, authorize } = require('../middlewares/authMiddleware');

router.get('/questions', authenticate, authorize('student'), assessmentController.getQuestions);
router.post('/submit', authenticate, authorize('student'), assessmentController.submitAssessment);
router.get('/status', authenticate, authorize('student'), assessmentController.getStatus);

module.exports = router;
