const Sequelize = require("sequelize");
/** @type {import('sequelize').Sequelize} */
const sequelize = require("../util/database");

const Cart = sequelize.define("cart", {
  id: {
    type: Sequelize.STRINGm,
    autoIncrement: true,
    allowNull: false,
    primaryKey: true,
  },
});

module.exports = Cart;
