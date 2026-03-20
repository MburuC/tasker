const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

const generateReferralCode = () => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
};

exports.register = async (req, res) => {
    try {
        const { name, email, phone, password, referralCode } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
        if (existingUser) {
            return res.status(400).json({ message: 'User with this email or phone already exists' });
        }

        // Handle referral
        let referredBy = null;
        if (referralCode) {
            const referrer = await User.findOne({ referralCode });
            if (referrer) {
                referredBy = referrer._id;
            }
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Setup Verification token
        const verificationToken = crypto.randomBytes(32).toString('hex');

        // Create new user
        const newUser = new User({
            name,
            email,
            phone,
            password: hashedPassword,
            referralCode: generateReferralCode(),
            referredBy,
            emailVerificationToken: verificationToken
        });

        await newUser.save();

        // Send Email
        try {
            const transporter = nodemailer.createTransport({
                host: process.env.SMTP_HOST || 'smtp.ethereal.email',
                port: process.env.SMTP_PORT || 587,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS
                }
            });

            const verifyUrl = `${process.env.APP_URL || 'http://localhost:5173'}/verify-email/${verificationToken}`;
            
            await transporter.sendMail({
                from: '"PayTasker Admin" <noreply@paytasker.com>',
                to: newUser.email,
                subject: 'Verify Your PayTasker Account',
                html: `<p>Hello ${name},</p><p>Please click <a href="${verifyUrl}">here</a> to verify your email.</p>`
            });
        } catch (mailError) {
            console.error('Failed to send verification email', mailError);
        }

        res.status(201).json({ 
            message: 'User registered successfully. Please check your email to verify your account, and pay the activation fee.',
            userId: newUser._id
        });
    } catch (error) {
        console.error('Registration Error:', error);
        res.status(500).json({ message: 'Server error during registration' });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Check user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid credentials' });
        }

        if (!user.isEmailVerified) {
            return res.status(403).json({ message: 'Please verify your email before logging in.' });
        }

        // Generate JWT Token
        const payload = {
            id: user._id,
            role: user.role,
            isPaid: user.isPaid
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

        res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                isPaid: user.isPaid,
                wallet: user.wallet
            }
        });
    } catch (error) {
        console.error('Login Error:', error);
        res.status(500).json({ message: 'Server error during login' });
    }
};

exports.verifyEmail = async (req, res) => {
    try {
        const { token } = req.params;
        const user = await User.findOne({ emailVerificationToken: token });

        if (!user) {
            return res.status(400).json({ message: 'Invalid or expired verification token' });
        }

        user.isEmailVerified = true;
        user.emailVerificationToken = undefined;
        await user.save();

        res.status(200).json({ message: 'Email verified successfully! You can now log in.' });
    } catch (error) {
        res.status(500).json({ message: 'Error verifying email' });
    }
};
