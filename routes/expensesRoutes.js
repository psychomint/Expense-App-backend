const express = require('express');
const { postExpense, getExpense, deleteExpense } = require('../controllers/expensesControllers');
const router = express.Router();

router.post('/addExpense', postExpense);
router.get('/ManageExpenses/:userId', getExpense);
router.delete('/deleteExpenses/:id',deleteExpense);


module.exports = router;