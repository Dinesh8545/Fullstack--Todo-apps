const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://root:root@completecoding.amv3hky.mongodb.net/todo?retryWrites=true&w=majority&appName=CompleteCoding",
  )
  .then(() => {
    console.log("Connected");
  })
  .catch((err) => {
    console.log(err);
  });
