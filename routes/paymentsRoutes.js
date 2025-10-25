const express = require('express');
const { processPayment, updatePaymentStatus, verifyPremium} = require('../controllers/paymentsControllers');
const router = express.Router();
const auth = require('../middleware/authentication');

router.post('/pay', auth.authentication, processPayment);
router.get('/payment-status/:paymentSessionId',updatePaymentStatus);
router.get('/verify-premium', auth.authentication,verifyPremium);




module.exports = router;