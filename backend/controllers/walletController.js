const User = require('../models/User');
const Withdrawal = require('../models/Withdrawal');
const paymentController = require('./paymentController');

// Get User Wallet Balance
exports.getWallet = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('wallet');
        res.status(200).json(user.wallet);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching wallet balances' });
    }
};

// Request Withdrawal
exports.requestWithdrawal = async (req, res) => {
    try {
        const { amount, phone } = req.body;
        const user = await User.findById(req.user._id);

        if (amount < 500) {
            return res.status(400).json({ message: 'Minimum withdrawal is KES 500' });
        }

        if (user.wallet.available < amount) {
            return res.status(400).json({ message: 'Insufficient available balance' });
        }

        // Deduct from available, add to pending withdrawal (or just deduct)
        user.wallet.available -= amount;
        await user.save();

        const withdrawal = new Withdrawal({
            user: user._id,
            amount,
            phone
        });

        await withdrawal.save();
        res.status(201).json({ message: 'Withdrawal request submitted successfully', withdrawal });

    } catch (error) {
        res.status(500).json({ message: 'Error requesting withdrawal', error: error.message });
    }
};

// Admin: Get all withdrawals
exports.getWithdrawals = async (req, res) => {
    try {
        const withdrawals = await Withdrawal.find().populate('user', 'name email phone');
        res.status(200).json(withdrawals);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching withdrawals' });
    }
};

// Admin: Approve/Reject Withdrawal
exports.reviewWithdrawal = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // 'approved' or 'rejected'

        const withdrawal = await Withdrawal.findById(id);
        if (!withdrawal || withdrawal.status !== 'pending') {
            return res.status(400).json({ message: 'Invalid withdrawal request' });
        }

        withdrawal.status = status;
        
        if (status === 'rejected') {
            // Refund the user
            await User.findByIdAndUpdate(withdrawal.user, {
                $inc: { 'wallet.available': withdrawal.amount }
            });
        }
        
        if (status === 'approved') {
            try {
                await paymentController.b2cPayout(withdrawal.phone, withdrawal.amount);
            } catch (err) {
                return res.status(500).json({ message: 'Failed to process M-Pesa payout. Please try again.' });
            }
        }
        
        await withdrawal.save();
        res.status(200).json({ message: `Withdrawal ${status} and processed successfully` });
    } catch (error) {
        res.status(500).json({ message: 'Error reviewing withdrawal', error: error.message });
    }
};
