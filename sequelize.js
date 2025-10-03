const { Sequelize } = require('sequelize');


// const User = require("./models/user.js");
const sequelize = new Sequelize('demo-db', 'postgres', 'VcR1172659', {
    host: 'localhost',
    dialect: 'postgres',
    port: 5432,
})

module.exports = sequelize