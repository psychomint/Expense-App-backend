const express = require('express');
const { postUser, getUser } = require('../controllers/usersControllers');
const router = express.Router();

router.post('/user/signup',postUser);
router.post('/user/login',getUser);

module.exports = router;