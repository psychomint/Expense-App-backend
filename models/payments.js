const { DataTypes } = require('sequelize');
const sequelize = require('../DB/DB_CONNECTION');

const payments = sequelize.define('payments', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    orderId: {
        type: DataTypes.UUID,
        allowNull: false
    },
    paymentSessionId: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    orderAmount: {
        type: DataTypes.DECIMAL(10, 2),  // Example: 99999999.99
        allowNull: false
    },
    orderCurrency: {
        type: DataTypes.STRING(10), // Example: "USD", "INR"
        allowNull: false
    },
    paymentStatus: {
        type: DataTypes.ENUM('Pending', 'Success', 'Failed'),
        defaultValue: 'Pending',
        allowNull: false
    }
},
{
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    indexes: [
        {
            unique: true,
            fields: ['paymentSessionId']
        },
        {
            fields: ['orderId']
        }
    ]
});

module.exports = payments;
