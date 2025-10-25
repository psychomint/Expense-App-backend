const { DataTypes } = require('sequelize');
const sequelize = require('../DB/DB_CONNECTION');

const users = sequelize.define('users', {
    id:{
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    email:{
        type:DataTypes.STRING(255),
        allowNull:false,
        unique:true,
        validate:{
            isEmail:true
        }
    },
    name:{
        type:DataTypes.STRING(55),
        allowNull:false
    },
    password:{
        type:DataTypes.TEXT,
        allowNull:false,
    },
    totalExpense: {
        type: DataTypes.DECIMAL(10, 2),  // Example: 99999999.99
        allowNull: false,
    },
    isPremium:{
        type:DataTypes.BOOLEAN,
        allowNull:true,
    }
},
{
    timestamps:true,
    createdAt:'created_at',
    updatedAt:'updated_at',
    indexes:[
        {
            fields:['created_at'],
        }
    ]
}
);

module.exports = users;
