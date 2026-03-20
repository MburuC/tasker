const mongoose = require('mongoose');

const withdrawalSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    phone: { type: String, required: true }, // M-Pesa number
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    mpesaReceiptNumber: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Withdrawal', withdrawalSchema);
