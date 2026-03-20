const axios = require('axios');
const User = require('../models/User');

// Middleware to get M-Pesa Access Token
exports.generateToken = async (req, res, next) => {
    try {
        const secret = process.env.MPESA_CONSUMER_SECRET;
        const consumer = process.env.MPESA_CONSUMER_KEY;
        const auth = Buffer.from(`${consumer}:${secret}`).toString('base64');

        const response = await axios.get(
            'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
            { headers: { Authorization: `Basic ${auth}` } }
        );

        req.mpesaToken = response.data.access_token;
        next();
    } catch (error) {
        console.error('M-Pesa token generation error:', error?.response?.data || error.message);
        return res.status(500).json({ message: 'Failed to generate payment token' });
    }
};

// Initiate STK Push
exports.stkPush = async (req, res) => {
    try {
        const { phone } = req.body;
        const token = req.mpesaToken;

        // Safaricom expects format: 2547XXXXXXXX
        let formattedPhone = phone;
        if (phone.startsWith('0')) {
            formattedPhone = `254${phone.substring(1)}`;
        } else if (phone.startsWith('+')) {
            formattedPhone = phone.substring(1);
        }

        const date = new Date();
        const timestamp = date.getFullYear() +
            ('0' + (date.getMonth() + 1)).slice(-2) +
            ('0' + date.getDate()).slice(-2) +
            ('0' + date.getHours()).slice(-2) +
            ('0' + date.getMinutes()).slice(-2) +
            ('0' + date.getSeconds()).slice(-2);

        const shortCode = process.env.MPESA_PAYBILL || '174379';
        const passkey = process.env.MPESA_PASSKEY;
        const password = Buffer.from(`${shortCode}${passkey}${timestamp}`).toString('base64');

        const requestBody = {
            BusinessShortCode: shortCode,
            Password: password,
            Timestamp: timestamp,
            TransactionType: 'CustomerPayBillOnline',
            Amount: 500, // KES 500 signup fee
            PartyA: formattedPhone,
            PartyB: shortCode,
            PhoneNumber: formattedPhone,
            CallBackURL: `${process.env.APP_URL || 'https://domain.ngrok-free.app'}/api/payment/callback`,
            AccountReference: 'PayTasker',
            TransactionDesc: 'Signup Fee Payment'
        };

        const response = await axios.post(
            'https://sandbox.safaricom.co.ke/mpesa/stkpush/v1/processrequest',
            requestBody,
            { headers: { Authorization: `Bearer ${token}` } }
        );

        res.status(200).json(response.data);
    } catch (error) {
        console.error('STK Push Error:', error?.response?.data || error.message);
        res.status(500).json({ message: 'Failed to initiate STK Push' });
    }
};

// Handle Callback
exports.mpesaCallback = async (req, res) => {
    try {
        const callbackData = req.body.Body.stkCallback;
        console.log('M-Pesa Callback:', JSON.stringify(callbackData));

        if (callbackData.ResultCode === 0) {
            // Payment success
            const items = callbackData.CallbackMetadata.Item;
            let amount, mpesaReceiptNumber, phoneNumber;

            items.forEach(item => {
                if (item.Name === 'Amount') amount = item.Value;
                if (item.Name === 'MpesaReceiptNumber') mpesaReceiptNumber = item.Value;
                if (item.Name === 'PhoneNumber') phoneNumber = item.Value;
            });

            // Normalize phone back to match what might be in DB: e.g., '07...' instead of '2547...'
            const dbPhone = `0${phoneNumber.toString().substring(3)}`;

            // Activate User
            const user = await User.findOneAndUpdate(
                { phone: dbPhone },
                { isPaid: true },
                { new: true }
            );

            // Handle referral credit if they were referred
            if (user && user.referredBy) {
                // Find referrer and add KES 400 to available wallet
                await User.findByIdAndUpdate(user.referredBy, {
                    $inc: { 'wallet.available': 400 }
                });
            }

            console.log(`Payment confirmed for receipt ${mpesaReceiptNumber}`);
        } else {
            console.log('Payment failed or cancelled by user');
        }

        res.status(200).json({ message: 'Callback received' });
    } catch (error) {
        console.error('Callback error:', error);
        res.status(500).json({ message: 'Callback processing failed' });
    }
};

// B2C Payout implementation (Withdrawals)
exports.b2cPayout = async (phone, amount) => {
    try {
        const secret = process.env.MPESA_CONSUMER_SECRET;
        const consumer = process.env.MPESA_CONSUMER_KEY;
        const auth = Buffer.from(`${consumer}:${secret}`).toString('base64');

        const tokenResponse = await axios.get(
            'https://sandbox.safaricom.co.ke/oauth/v1/generate?grant_type=client_credentials',
            { headers: { Authorization: `Basic ${auth}` } }
        );
        const token = tokenResponse.data.access_token;

        let formattedPhone = phone;
        if (phone.startsWith('0')) formattedPhone = `254${phone.substring(1)}`;

        const requestBody = {
            InitiatorName: process.env.MPESA_INITIATOR_NAME || 'testapi',
            SecurityCredential: process.env.MPESA_SECURITY_CREDENTIAL || 'test',
            CommandID: 'BusinessPayment',
            Amount: amount,
            PartyA: process.env.MPESA_SHORTCODE || '600996',
            PartyB: formattedPhone,
            Remarks: 'PayTasker Withdrawal',
            QueueTimeOutURL: `${process.env.APP_URL || 'https://domain.ngrok-free.app'}/api/payment/b2c-timeout`,
            ResultURL: `${process.env.APP_URL || 'https://domain.ngrok-free.app'}/api/payment/b2c-result`,
            Occasion: 'Withdrawal'
        };

        const response = await axios.post(
            'https://sandbox.safaricom.co.ke/mpesa/b2c/v1/paymentrequest',
            requestBody,
            { headers: { Authorization: `Bearer ${token}` } }
        );

        return response.data;
    } catch (error) {
        console.error('B2C Error:', error?.response?.data || error.message);
        throw new Error('Failed to initiate B2C payment');
    }
};

exports.b2cResult = async (req, res) => {
    console.log('B2C Result Callback:', JSON.stringify(req.body));
    res.status(200).json({ message: 'B2C Result received' });
};

exports.b2cTimeout = async (req, res) => {
    console.log('B2C Timeout Callback:', JSON.stringify(req.body));
    res.status(200).json({ message: 'B2C Timeout received' });
};
