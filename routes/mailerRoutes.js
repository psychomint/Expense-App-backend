const express = require('express');
const mailer = require('../controllers/mailerControllers');
const router = express.Router();

router.post('/send',mailer)
module.exports = router;