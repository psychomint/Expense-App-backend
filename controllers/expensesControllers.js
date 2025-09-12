const sequelize = require('../DB/DB_CONNECTION');
const {expense, users} = require('../models/index');
const jwt = require('jsonwebtoken');

const postExpense = async (req,res) => {
    const transaction = await sequelize.transaction();
    try{
        const {userId,expenseAmount,expenseDescription,expenseCategory} = req.body;
        
        const decryptUserId = jwt.verify(userId,"a-string-secret-at-least-256-bits-long",);

        console.log(decryptUserId);
        const expenseInfo = await expense.create({
            userId:decryptUserId?.userId,
            expenseAmount,
            expenseDescription,
            expenseCategory
        },{transaction});

    

        if(!expenseInfo) return res.status(500).send("Unable to store in DB");

        //  const updateExpense = await users.update({
        //     totalExpense:users.totalExpense+expenseAmount},
        //     {
        //     where:{
        //         id:decryptUserId
        //     }
        //  });
        const updateExpense = await users.increment(
                                { totalExpense: expenseAmount },
                                { where: { id: decryptUserId?.userId }, transaction }
                                );
        
        await transaction.commit();

        res.status(201).json(expenseInfo);
    }
    catch(err){
        console.log(err);
        await transaction.rollback();
        res
        .status(500)
        .send({ error: err.errors?.[0]?.message || "Internal Server Error" });
        }
    
}


const getExpense = async (req,res) => {
    try{
    const {userId} = req.params;
    const decryptUserId = jwt.verify(userId,"a-string-secret-at-least-256-bits-long",);

    const expenseList = await expense.findAll({where:{
        userId:decryptUserId.userId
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