const User = require('../models/User');
const Task = require('../models/Task');
const Submission = require('../models/Submission');
const Withdrawal = require('../models/Withdrawal');

exports.getAnalytics = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const paidUsers = await User.countDocuments({ isPaid: true });
        const totalTasks = await Task.countDocuments();
        const pendingSubmissions = await Submission.countDocuments({ status: 'pending' });
        const pendingWithdrawals = await Withdrawal.countDocuments({ status: 'pending' });

        res.status(200).json({
            totalUsers,
            paidUsers,
            totalTasks,
            pendingSubmissions,
            pendingWithdrawals
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching analytics' });
    }
};

exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users' });
    }
};
