const Task = require('../models/Task');
const Submission = require('../models/Submission');
const User = require('../models/User');

exports.createTask = async (req, res) => {
    try {
        const { title, instructions, paymentAmount, submissionType } = req.body;
        const task = new Task({ title, instructions, paymentAmount, submissionType });
        await task.save();
        res.status(201).json(task);
    } catch (error) {
        res.status(500).json({ message: 'Error creating task', error: error.message });
    }
};

exports.getTasks = async (req, res) => {
    try {
        const tasks = await Task.find({ status: 'active' });
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tasks' });
    }
};

exports.submitTask = async (req, res) => {
    try {
        const { taskId, proofContent } = req.body;
        
        // Prevent duplicate submissions
        const existing = await Submission.findOne({ task: taskId, user: req.user._id });
        if (existing) {
            return res.status(400).json({ message: 'You have already submitted this task' });
        }

        const submission = new Submission({
            task: taskId,
            user: req.user._id,
            proofContent
        });
        await submission.save();
        res.status(201).json({ message: 'Task submitted successfully', submission });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting task', error: error.message });
    }
};

exports.getSubmissions = async (req, res) => {
    try {
        const submissions = await Submission.find({ status: 'pending' }).populate('task').populate('user', 'name email');
        res.status(200).json(submissions);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching submissions' });
    }
};

exports.reviewSubmission = async (req, res) => {
    try {
        const { submissionId } = req.params;
        const { status } = req.body; // 'approved' or 'rejected'

        const submission = await Submission.findById(submissionId).populate('task');
        if (!submission) {
            return res.status(404).json({ message: 'Submission not found' });
        }

        if (submission.status !== 'pending') {
            return res.status(400).json({ message: 'Submission already reviewed' });
        }

        submission.status = status;
        await submission.save();

        if (status === 'approved') {
            // Credit the user's pending wallet
            await User.findByIdAndUpdate(submission.user, {
                $inc: { 'wallet.pending': submission.task.paymentAmount }
            });
        }

        res.status(200).json({ message: `Submission ${status} successfully` });
    } catch (error) {
        res.status(500).json({ message: 'Error reviewing submission', error: error.message });
    }
};
