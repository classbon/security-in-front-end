const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const db = new sqlite3.Database("db.sqlite");

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static("views"));

// Create users table and insert a test user
db.serialize(() => {
  db.run(`DROP TABLE IF EXISTS users`);
  db.run(`CREATE TABLE users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT,
    password TEXT
  )`);
  db.run(`INSERT INTO users (username, password) VALUES ('admin', 'admin123')`);
  db.run(
    `INSERT INTO users (username, password) VALUES ('mehran', 'mehran123')`
  );
  db.run(`INSERT INTO users (username, password) VALUES ('ali', 'ali123')`);
});

// Serve login page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "login.html"));
});

// Vulnerable login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // ❌ VULNERABLE TO SQL INJECTION
  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

  console.log(`Running query: ${query}`);

  db.get(query, (err, row) => {
    if (err) return res.send("DB Error");
    if (row) {
      res.send(`<h2>✅ Welcome, ${row.username}!</h2>`);
    } else {
      res.send("<h2>❌ Invalid credentials</h2>");
    }
  });
});
// GET search page
app.get("/search", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "search.html"));
});

// ❌ VULNERABLE user search
app.post("/search", (req, res) => {
  const { username } = req.body;

  // ⚠️ Vulnerable SQL
  const query = `SELECT * FROM users WHERE username LIKE '%${username}%'`;

  console.log(`Running query: ${query}`);

  db.all(query, (err, rows) => {
    if (err) return res.send("DB Error");

    if (rows.length > 0) {
      const resultHtml = rows
        .map(
          (user) => `
          <li>🧑‍💻 <strong>${user.username}</strong> / 🔐 ${user.password}</li>
        `
        )
        .join("");

      res.send(`
          <h2>🔍 Results:</h2>
          <ul>${resultHtml}</ul>
          <a href="/search">🔙 Search again</a>
        `);
    } else {
      res.send(
        '<h2>❌ No users found</h2><a href="/search">🔙 Search again</a>'
      );
    }
  });
});

// Start server
app.listen(4545, () => {
  console.log("Server running at http://localhost:4545");
});

//     payload
//  => ' OR 1=1 --
//SELECT * FROM users WHERE username = '' OR 1=1 --' AND password = 'anything'
