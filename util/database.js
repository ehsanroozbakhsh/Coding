/* const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "node-project",
  password: "admin",
});

module.exports = pool.promise(); */
const Sequelize = require("sequelize");
const sequelize = new Sequelize("node-project", "root", "admin", {
  dialect: "mysql",
  host: "localhost",
});

module.exports = sequelize;
