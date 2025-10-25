const express = require('express');
const { postExpense, getExpense, deleteExpense, downloadExpense } = require('../controllers/expensesControllers');
const router = express.Router();
const auth = require('../middleware/authentication');

router.post('/addExpense', auth.authentication, postExpense);
router.get('/ManageExpenses/:userId', auth.authentication, getExpense);
router.delete('/deleteExpenses/:id',auth.authentication, deleteExpense);
router.get('/download', auth.authentication, downloadExpense)


module.exports = router;