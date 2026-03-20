const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    isPaid: { type: Boolean, default: false }, // Must pay KES 500 to activate
    isEmailVerified: { type: Boolean, default: false },
    emailVerificationToken: { type: String },
    wallet: {
        available: { type: Number, default: 0 },
        pending: { type: Number, default: 0 }
    },
    referralCode: { type: String, unique: true },
    referredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
