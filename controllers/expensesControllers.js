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


const getExpense = async (req,res) => {
    try{
    const {userId} = req.params;
    const expenseList = await expense.findAll({where:{
        userId
    }});
    if(expenseList.length === 0) return res.status(404).json({ error: "No expenses found for this user" });
    return res.status(200).json(expenseList);
    }
    catch(err){
    console.log(err);
    res
      .status(500)
      .send({ error: err.errors?.[0]?.message || "Internal Server Error" });
    }


}

const deleteExpense = async (req,res) => {
    try{
        const {id} = req.params;
        const affectedRows = await expense.destroy({where:{
            id
        }});
        if(affectedRows === 0) return res.status(404).json({msg:"affectedRows is 0"});
        res.status(200).json({deletedRows:affectedRows});
    }
    catch(err){
    console.log(err);
    res
      .status(500)
      .send({ error: err.errors?.[0]?.message || "Internal Server Error" });
    }
    

}


module.exports = {
    postExpense,
    getExpense,
    deleteExpense
}