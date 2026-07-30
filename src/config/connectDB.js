const { sequelize } = require('sequelize');

const sequelize = new Sequelize('MecaTest', 'root', 'null', {
    host: 'localhost',
    dialect: 'mssql'
});

let connectDB = () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

module.exports = connectDB;