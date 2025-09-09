const { DataTypes } = require('sequelize');
const sequelize = require('../DB/DB_CONNECTION');
const user = require('./users');

const expense = sequelize.define('expense',{
    id:{
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: user, // ya imported Users model
            key: 'id'
        },
        onDelete: 'CASCADE'
    },
    expenseAmount:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    expenseDescription:{
        type:DataTypes.STRING(55),
        allowNull:false
    },
    expenseCategory: {
        type: DataTypes.ENUM('food', 'petrol', 'salary', 'rent'),
        allowNull: false,
    },
},
{
    timestamps:true,
    createdAt:'created_at',
    updatedAt:'updated_at',
    indexes:[
        {
            fields: ['userId']
        }
    ]
});

module.exports =  expense;