const express = require('express');
const { postUser, loginUser } = require('../controllers/usersControllers');
const router = express.Router();

router.post('/user/signup',postUser);
router.post('/user/login',loginUser);

module.exports = router;