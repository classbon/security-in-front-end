const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const PORT = 3000;
const SECRET_KEY = "super_secret";

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static("public"));

const db = new sqlite3.Database("./database.db");

// Create table if not exists
db.run(
  "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password TEXT)"
);

// Signup
app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  const hashed = bcrypt.hashSync(password, 8); //2^8 rounds
  // salt => 16 bytes
  console.log(hashed);

  db.run(
    "INSERT INTO users (username, password) VALUES (?, ?)",
    [username, hashed],
    function (err) {
      if (err) return res.send("Signup failed: " + err.message);
      const token = jwt.sign({ id: this.lastID, username }, SECRET_KEY);
      res.send("Signup successful! Your token: " + token);
    }
  );
});

// Login
app.post("/login", (req, res) => {
  const { username, password } = req.body;
  db.get("SELECT * FROM users WHERE username = ?", [username], (err, user) => {
    if (err || !user || !bcrypt.compareSync(password, user.password)) {
      return res.send("Login failed.");
    }
    const token = jwt.sign({ id: user.id, username }, SECRET_KEY);
    res.send("Login successful! Your token: " + token);
  });
});

// Protected route
app.get("/secret", (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).send("No token provided");

  const token = auth.split(" ")[1];
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    console.log(decoded);

    res.send("Welcome, " + decoded.username + "! This is a protected route.");
  } catch {
    res.status(403).send("Invalid token.");
  }
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
