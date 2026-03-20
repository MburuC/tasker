const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

// Route to initiate STK Push
// We require the user to be logged in to pay for their account, or we can just accept phone number.
// Using 'protect' ensures we know who is paying, but they can't do anything else since isPaid is checked elsewhere.
router.post('/stkpush', protect, paymentController.generateToken, paymentController.stkPush);

// CallBack URL for M-Pesa
router.post('/callback', paymentController.mpesaCallback);

// B2C Hooks
router.post('/b2c-result', paymentController.b2cResult);
router.post('/b2c-timeout', paymentController.b2cTimeout);

module.exports = router;
