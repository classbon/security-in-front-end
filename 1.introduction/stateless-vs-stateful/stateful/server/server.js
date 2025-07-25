const express = require("express");
const cors = require("cors");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const FileStore = require("session-file-store")(session); // Pass express-session to FileStore

const app = express();
const PORT = 5000;

// Use middleware
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: function (origin, callback) {
      callback(null, true);
    }, // Set to the actual frontend origin
    credentials: true, // Important for session cookies
  })
);
// Session setup (in-memory store for development)
app.use(
  session({
    secret: "your-secret-key",
    store: new FileStore({
      path: "./sessions", // Directory to store session files
      logFn: function () {}, // Optional: disable logging
      retries: 5, // Optional: number of retries for file operations
      ttl: 3600, // Optional: session time-to-live in seconds (default is 3600)
      stringify: true, // Optional: ensures data is stringified to JSON
    }),
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // set to true in production with HTTPS
      maxAge: 1000 * 60 * 60, // 1 hour
    },
  })
);

// Fake user database
const users = [
  { username: "admin", password: "1234" },
  { username: "admin2", password: "1234" },
];

// Login route
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  // Create session
  req.session.user = { username };
  console.log(req.sessionID);

  res.json({ message: "Login successful", sessionID: req.sessionID });
});

// Middleware to protect dashboard
function authMiddleware(req, res, next) {
  console.log(req.session);
  if (req.session && req.session.user) {
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
}

// Protected dashboard route
app.get("/dashboard", authMiddleware, (req, res) => {
  console.log(req.session);

  res.json({
    message: `Welcome to your dashboard, ${req.session.user.username}!`,
    sessionID: req.sessionID,
  });
});

// Logout route
app.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ message: "Logged out" });
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
