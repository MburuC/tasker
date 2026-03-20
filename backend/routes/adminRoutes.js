const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/analytics', protect, admin, adminController.getAnalytics);
router.get('/users', protect, admin, adminController.getUsers);

module.exports = router;
