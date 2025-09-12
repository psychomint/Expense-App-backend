const { DataTypes } = require('sequelize');
const sequelize = require('../DB/DB_CONNECTION');

const forgetPassword = sequelize.define('forgetPassword', {
    id:{
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    isActive:{
        type:DataTypes.BOOLEAN,
        allowNull:false,
    }
},
{
    timestamps:true,
    createdAt:'created_at',
    updatedAt:'updated_at',
}
);

module.exports = forgetPassword;
