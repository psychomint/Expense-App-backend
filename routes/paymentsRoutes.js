const express = require('express');
const { processPayment, updatePaymentStatus, verifyPremium} = require('../controllers/paymentsControllers');
const router = express.Router();

router.post('/pay/:userId',processPayment);
router.get('/payment-status/:paymentSessionId',updatePaymentStatus);
router.get('/verify-premium/:userId',verifyPremium);




module.exports = router;