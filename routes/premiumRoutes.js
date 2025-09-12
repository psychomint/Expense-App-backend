const express = require('express');
const { getLeaderboardData } = require('../controllers/premiumControllers');
const router = express.Router();

router.get('/showLeaderboard',getLeaderboardData);


module.exports = router;