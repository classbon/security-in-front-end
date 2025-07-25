const express = require("express");
const path = require("path");
const app = express();
const cookieParser = require("cookie-parser");




const PORT = 6565;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(cookieParser());

let userDB = {
  id: 1,
  username: "dearmehran",
  status: "active",
  deletedAt: null,
};

const VALID_TOKEN = "secure-user-token";

// Middleware to check token
function checkAuth(req, res, next) {
  const token = req.cookies.auth_token;
  console.log(req.cookies);

  if (token === VALID_TOKEN) {
    next();
  } else {
    res.status(403).send("Access Denied");
  }
}

// 🏠 Landing page
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/login", (req, res) => {
  // simulate login success
  res.cookie("auth_token", VALID_TOKEN, {
    httpOnly: true, // protect from XSS
    maxAge: 24 * 60 * 60 * 1000, // 1 day
  });
  res.send(`<h1>Login successful</h1><a href='/delete-account'>Go to delete page</a>`);
});

// 🔥 Protected delete account page
app.get("/delete-account", checkAuth, (req, res) => {
  res.sendFile(path.join(__dirname, "public", "delete.html"));
});

app.post("/confirm-delete", checkAuth, (req, res) => {
  console.log("deleted");

  // simulate deletion
  userDB.status = "pending-delete";
  userDB.deletedAt = Date.now();
  setTimeout(() => {
    userDB.status = "deleted";
    console.log("User account deleted permanently.");
  }, 7 * 24 * 60 * 60 * 1000); // simulate 7 days in real-world

  res.send(`<h1>Your account is scheduled to be deleted</h1>
    <p>You have 7 days to recover it. Status: ${userDB.status}</p>`);
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
