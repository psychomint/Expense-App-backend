const express = require('express');
const { postExpense } = require('../controllers/expensesControllers');
const router = express.Router();

router.post('/expense/addExpense', postExpense)


module.exports = router;