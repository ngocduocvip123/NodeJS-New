require('dotenv').config();
const { Sequelize } = require('sequelize');

// Khởi tạo đối tượng sequelize kết nối tới SQL Server (mssql)
const sequelize = new Sequelize(
    process.env.DB_NAME || 'MecaTest',
    process.env.DB_USERNAME || 'sa',
    process.env.DB_PASSWORD || 'alele123456',
    {
        host: process.env.DB_HOST || 'localhost',
        port: process.env.DB_PORT || 1433,
        dialect: 'mssql',
        logging: false,
        dialectOptions: {
            options: {
                encrypt: false,
                trustServerCertificate: true
            }
        }
    }
);

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

module.exports = connectDB;