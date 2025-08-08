import express from 'express';
import Razorpay from 'razorpay';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import crypto from 'crypto';

dotenv.config();

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_SECRET
})

// Route to create a razorpay payment order
app.post('/create order', async (req, res) => {
    const { amount } = req.body;
    const options = {
        amount: amount * 100,
        currency: 'INR',
        receipt: 'receipt#1' + Date.now(),
    };
    try {
        const order = await razorpay.orders.create(options);
        res.status(200).json({
            key: 'YOUR_RAZORPAY_KEY_ID',
            amount: order.amount,
            currency: order.currency,
            id: order.id
        });
    } catch (error) {
        res.status(500).json({ error: 'Create Order failed' });
    }
});
// Route to verify razorpay payment signature
app.post('/verify payment', async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    const key_secret = 'YOUR_RAZORPAY_KEY_SECRET';

    const generated_signature = crypto
        .createHmac('sha256', key_secret)
        .update(razorpay_order_id + "|", razorpay_payment_id)
        .digest('hex');
    if (generated_signature === razorpay_signature) {
        res.status(200).json({ message: 'payment verified successfully' });
    } else {
        res.status(400).json({ message: "Inavalid signature"});
    }
})

const PORT = process.env.PORT || 9000;
app.listen(PORT, async () => {
    try {
        console.log(`server runnig on port: ${PORT}`);
    }
    catch (error) {

    }
});


