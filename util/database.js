const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "node-project",
  password: "admin",
});

module.exports = pool.promise();
