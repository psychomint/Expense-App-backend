const express = require('express');
const { processPayment, updatePaymentStatus} = require('../controllers/paymentsControllers');
const router = express.Router();

router.post('/pay',processPayment);
router.get('/payment-status/:paymentSessionId',updatePaymentStatus);




module.exports = router;