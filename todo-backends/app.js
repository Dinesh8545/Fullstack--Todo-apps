//Core Module
const path = require("path");
const dns = require("node:dns/promises");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
//External Module
const express = require("express");
const bodyParser = require('body-parser')
const cors = require('cors');
const { default: mongoose } = require("mongoose");
//Local Module
const errorController = require("./Controllers/error");
const todoItemsRouter = require("./routes/todoitemsRouter");
const app = express();
app.use(express.urlencoded());
app.use(express.json());
app.use(cors());
app.use("/api/todo", todoItemsRouter);
app.use(errorController.errormessgae);
const PORT = 3000;
   const url = "mongodb+srv://root:root@completecoding.amv3hky.mongodb.net/todo?appName=CompleteCoding";

mongoose
  .connect(url)
  .then(() => {
    console.log("Connected To Mongo");
    app.listen(PORT, () => {
      console.log(`Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error while connecting to mongo", err);
  });
