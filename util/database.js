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

let _db;

const mongodb = require("mongodb");
const MongoClient = mongodb.MongoClient;

const mongoConnect = (callback) => {
  MongoClient.connect("mongodb://127.0.0.1:27017/node_shop")
    .then((client) => {
      console.log(
        "Connecteddd!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!",
      );
      _db = client.db();
      callback();
    })
    .catch((err) => {
      console.log(err);
      throw err;
    });
};

const getDb = () => {
  if (_db) {
    return _db;
  }
  throw new Error("No database found!");
};

exports.mongoConnect = mongoConnect;
exports.getDb = getDb;
