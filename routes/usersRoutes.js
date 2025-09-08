const express = require('express');
const { postUser } = require('../controllers/usersControllers');
const router = express.Router();

router.post('/user/signup',postUser);
module.exports = router;