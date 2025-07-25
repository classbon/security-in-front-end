// server.js
const express = require("express");
const app = express();
const path = require("path");

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/malicious", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "malicious.html"));
});

app.listen(7000, () => {
  console.log("🚀 Server running at http://localhost:7000");
});
