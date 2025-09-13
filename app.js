const express = require("express");
const db = require("./DB/DB_CONNECTION");

const app = express();
app.use(express.json());


const cors = require("cors");
app.use(cors(
  // { 
  //   origin: "http://localhost:1234" 
  // }
));


require('dotenv').config();
require('./models');



const usersRoute = require('./routes/usersRoutes');
app.use('/',usersRoute);

const expenseRoute = require('./routes/expensesRoutes');
const auth = require('./middleware/authentication');
app.use('/expense',auth.authentication,expenseRoute);

const paymentRoute = require('./routes/paymentsRoutes');
app.use('/payment',paymentRoute);

const premiumRoute = require('./routes/premiumRoutes');
app.use('/premium',premiumRoute);
const port = process.env.PORT;

// const mailerRoute = require('./routes/mailerRoutes');

// app.use('/reset', mailerRoute);  // attach directly as route handler

const password = require('./routes/passwordRoutes');
app.use('/password',password);

db.authenticate() // test connection first
.then(() => {
    console.log("Database connected successfully.");
    return db.sync({ force: false });
  })
.then(() => {
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
.catch((err) => {
    console.error("Error connecting to database:", err);
  });
