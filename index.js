const express = require("express");
const mongoose = require("mongoose");
const router = require("./routes/users.route.js");
const app = express();

app.use(express.json());

app.use("/api/users", router);

app.get("/", (req, res) => {
  res.send(
    "Welcome to a basic Express + MongoDB app. This app is just a users manager, where you can Create, Read, Update and Delete data",
  );
});

mongoose
  .connect(
    "mongodb+srv://admin:12345@cluster0.ppapupa.mongodb.net/?appName=Cluster0",
  )
  .then(() => {
    console.log("Database connect");
    app.listen(3000, () => console.log("Running on http://localhost:3000"));
  })
  .catch(() => console.error("Connection failed!"));
