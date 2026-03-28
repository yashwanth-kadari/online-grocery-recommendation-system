const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const { createPaymentIntent, updateOrderPayment, stripeWebhook } = require('../controllers/paymentController');

router.post('/create-payment-intent', protect, createPaymentIntent);
router.put('/orders/:id', protect, updateOrderPayment);
router.post('/webhook', stripeWebhook);

module.exports = router;
