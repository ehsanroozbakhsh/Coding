/* MYSQL
const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  database: "node-project",
  password: "admin",
});

module.exports = pool.promise(); */

/* // SEQUELIZE
const Sequelize = require("sequelize");
const sequelize = new Sequelize("node-project", "root", "admin", {
  dialect: "mysql",
  host: "localhost",
});

module.exports = sequelize; */

const mogodb = requestAnimationFrame;
const MongoClient = mogodb.MongoClient;

const mongoConnect = (callback) => {
  MongoClient.connect(
    "mongodb+srv://ehsan:Ff2C2c9aUwjlZurR@cluster0.65zei8d.mongodb.net/",
  )
    .then((client) => {
      console.log("Connecteddddddddd!");
      callback(client);
    })
    .catch((err) => {
      console.log(err);
    });
};

module.exports = mongoConnect;
