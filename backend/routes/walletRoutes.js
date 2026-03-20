const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const { protect, admin } = require('../middleware/authMiddleware');

// User routes
router.get('/', protect, walletController.getWallet);
router.post('/withdraw', protect, walletController.requestWithdrawal);

// Admin routes
router.get('/withdrawals', protect, admin, walletController.getWithdrawals);
router.put('/withdrawals/:id', protect, admin, walletController.reviewWithdrawal);

module.exports = router;
