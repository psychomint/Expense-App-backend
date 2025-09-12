const { users,expense } = require('../models/index')
const { fn, col } = require("sequelize");

const getLeaderboardData = async (req,res) => {
    try{
        // SELECT expenseDB.users.name, expenseDB.users.email, SUM(expenseDB.expenses.expenseAmount) AS total_count
        // FROM expenseDB.users
        // LEFT JOIN expenseDB.expenses 
        // ON expenseDB.users.id = expenseDB.expenses.userId
        // GROUP BY expenseDB.users.id
        // ORDER BY total_count desc;
        
        // const result = await users.findAll({
        //                     attributes: [
        //                         "name",
        //                         "email",
        //                         [fn("SUM", col("expenses.expenseAmount")), "total_count"]
        //                     ],
        //                     include: [
        //                         {
        //                         model: expense,
        //                         attributes: [],
        //                         required: false   // makes it LEFT JOIN instead of INNER JOIN
        //                         }
        //                     ],
        //                     group: ["users.id"],   // GROUP BY users.id
        //                     order: [[fn("SUM", col("expenses.expenseAmount")), "DESC"]],
        //                     raw: true
        //                 });
        const result = await users.findAll({
            order: [[col('totalExpense'), "DESC"]]
        });
        
        res.status(200).json(result);
    }
    catch(err){
        console.log(err);
        res.status(500).json({message:"error processing leaderboard"})
    }
}

module.exports = {
    getLeaderboardData,
}