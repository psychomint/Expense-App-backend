const express = require('express');
const { forgetPassword } = require('../controllers/passwordControllers');
const router = express.Router();

router.post('/reset-password/:id',forgetPassword)
module.exports = router;