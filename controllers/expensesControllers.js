const {expense} = require('../models/index');


const postExpense = async (req,res) => {
    const {userId,expenseAmount,expenseDescription,expenseCategory} = req.body;
    
    const expenseInfo = await expense.create({
        userId,
        expenseAmount,
        expenseDescription,
        expenseCategory
    });

    if(!expenseInfo) return res.status(500).send("Unable to store in DB");
    res.status(201).json(expenseInfo);
}


module.exports = {
    postExpense,
    
}