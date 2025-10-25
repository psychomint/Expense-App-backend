const sequelize = require('../DB/DB_CONNECTION');
const {expense, users} = require('../models/index');
const jwt = require('jsonwebtoken');

const postExpense = async (req,res) => {
    const transaction = await sequelize.transaction();
    try{
        const {expenseAmount,expenseDescription,expenseCategory} = req.body;
        console.log(expenseAmount,expenseDescription,expenseCategory);
        const userId = req.user?.userId
        console.log("userId","postExpense", userId)
        //const decryptUserId = jwt.verify(userId,"a-string-secret-at-least-256-bits-long",);

        //console.log(decryptUserId);
        const expenseInfo = await expense.create({
            userId:userId,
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
        //if(expenseAmount < 0){
            //expenseAmount = -(expenseAmount)
            console.log("expenseAmount",expenseAmount);
        const updateExpense = await users.increment(
                                { totalExpense: expenseAmount },
                                { where: { id: userId }, transaction }
                                );
        //}

        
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
//http://localhost:3000/expense/ManageExpenses/${userId}
//o?pageNumber=${pageNum}?rowsPerPage=${rowNum}
    const userId = req.user?.userId;
    const {pageNumber = 1, rowsPerPage = 5} = req.query;
    const limitValue = Number(rowsPerPage);
    const skipValue = (pageNumber-1)*rowsPerPage;
    console.log(pageNumber,rowsPerPage,limitValue,skipValue);
    //const decryptUserId = jwt.verify(userId,"a-string-secret-at-least-256-bits-long",);

    const totalCount = await expense.count({
      where: { userId }
    });

    const expenseList = await expense.findAll({where:{
        userId
    },
    limit:limitValue,
    offset:skipValue
});
    if(expenseList.length === 0) return res.status(200).json(expenseList);
    let exp = 0, inc = 0;
    //console.log(expenseList);
    const totalPages = Math.ceil(totalCount / limitValue)
    const data = expenseList.forEach((e)=>{
        //console.log(e?.dataValues?.expenseAmount);
        if(e?.dataValues?.expenseAmount < 0){
            exp = exp + (-1*(e?.dataValues?.expenseAmount));
            
        }
        else{
            inc = inc + e?.dataValues?.expenseAmount;
        }
        e.dataValues.expense = exp;
        e.dataValues.income = inc;
        e.dataValues.totalPages = totalPages;
    })
    //console.log(JSON.stringify(expenseList));
    // const totalPagesObj = {
    //     totalPages: Math.ceil(totalCount / limitValue)
    // };
    // console.log(totalPagesObj);
    // expenseList.push(totalPagesObj)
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
        const userIdData = await expense.findOne({where:{id}});
        const userId = req.user?.userId;
        console.log("userId", "deleteExpense", userId);
        const affectedRows = await expense.destroy({where:{
            id
        }});
        if(affectedRows === 0) return res.status(404).json({msg:"affectedRows is 0"});
        else{
            // console.log(userIdData?.userId);
            console.log("expenseAmount to be deleted --> ", userIdData.expenseAmount);
            if(userIdData.expenseAmount < 0){
                await users.increment(
                            { totalExpense: -userIdData.expenseAmount }, // subtract directly
                            { where: { id: userIdData.userId } }
                );
            }
            else{
                await users.decrement(
                            { totalExpense: userIdData.expenseAmount }, // subtract directly
                            { where: { id: userIdData.userId } }
                );
            }
            res.status(200).json({deletedRows:affectedRows});
        }
        
    }
    catch(err){
    console.log(err);
    res
      .status(500)
      .send({ error: err.errors?.[0]?.message || "Internal Server Error" });
    }
    

}

const downloadExpense = async (req,res) => {
    const userId = req.user?.userId;
    // const data = await getExpense(userId);
    //console.log(await getExpense(userId));
    console.log("userId","downloadExpense", userId);
}

module.exports = {
    postExpense,
    getExpense,
    deleteExpense,
    downloadExpense
}