const path = require("node:path");

const bodyParser = require("body-parser");
const express = require("express");
const helmet = require("helmet");

const { Route, route } = require("./routes/router");
require("./routes/web");

// require("./routes/admin");
// require("./routes/shop");
const { get404 } = require("./controllers/errors");

/* SEQUELIZE
const sequelize = require("./util/database");
const Product = require("./models/product");
const User = require("./models/user");
const Cart = require("./models/cart");
const CartItem = require("./models/cart-item");
const Order = require("./models/order");
const OrderItem = require("./models/order-item"); */
const mongoConnect = require("./util/database");

const app = express();

app.disable("x-powered-by");
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        imgSrc: ["'self'", "data:", "https:"],
      },
    },
  }),
);

app.set("view engine", "ejs");
app.set("views", "views");

app.locals.route = route;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.use((req, res, next) => {
  /* User.findByPk(1)
    .then((user) => {
      req.user = user;
      next();
    })
    .catch((err) => {
      console.log(err);
    }); */
});

app.use(Route.router);

app.use(get404);

/* mySql
Product.belongsTo(User, { constraints: true, onDelete: "CASCADE" });
User.hasMany(Product);
User.hasOne(Cart);
Cart.belongsTo(User);
Cart.belongsToMany(Product, { through: CartItem });
Product.belongsToMany(Cart, { through: CartItem });
Order.belongsTo(User);
User.hasMany(Order);
Order.belongsToMany(Product, { through: OrderItem });

sequelize
  // .sync({ force: true })
  .sync()
  .then((result) => {
    return User.findByPk(1);
    // app.listen(3000);
  })
  .then((user) => {
    if (!user) {
      return User.create({ name: "Ehsan", email: "test@tost.com" });
    }
    return user;
  })
  .then((user) => {
    return user.createCart();
  })
  .then((cart) => {
    app.listen(3000);
  })
  .catch((err) => {
    console.log(err);
  }); */

mongoConnect((client) => {
  console.log(client);
  app.listen(3000);
});
