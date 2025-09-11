const sequelize = require('../DB/DB_CONNECTION');
const users = require('./users');
const expense = require('./expense');
const payment = require('./payments');
users.hasMany(expense, { foreignKey: 'userId' });
expense.belongsTo(users, { foreignKey: 'userId' });



module.exports = {
    users,
    expense,
    payment
}