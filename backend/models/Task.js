const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    instructions: { type: String, required: true },
    paymentAmount: { type: Number, required: true },
    submissionType: { type: String, enum: ['text', 'link', 'image'], required: true },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' }
}, { timestamps: true });

module.exports = mongoose.model('Task', taskSchema);
