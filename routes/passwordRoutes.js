const express = require('express');
const { resetpassword, forgotPassword, updatepassword } = require('../controllers/passwordControllers');
const router = express.Router();


router.get('/forgot-password',forgotPassword);
router.get('/reset-password/:id',resetpassword);
router.get('/updatepassword/:resetpasswordid', updatepassword)

module.exports = router;