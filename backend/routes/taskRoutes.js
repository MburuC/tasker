const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { protect, admin } = require('../middleware/authMiddleware');

// User routes
router.get('/', protect, taskController.getTasks);
router.post('/submit', protect, taskController.submitTask);

// Admin routes
router.post('/', protect, admin, taskController.createTask);
router.get('/submissions', protect, admin, taskController.getSubmissions);
router.put('/submissions/:submissionId', protect, admin, taskController.reviewSubmission);

module.exports = router;
