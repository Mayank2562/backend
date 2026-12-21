require("dotenv").config();
const express = require("express");
const app = express();
const port = 4000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});
app.get("/leetcode", (req, res) => {
  res.send("Mayank2562");
});
app.get("/instagram", (req, res) => {
  res.send("Mayank_62");
});
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
