const https = require("https");
const express = require("express");
const helmet = require("helmet");
const fs = require("fs");
const path = require("path");

const app = express();

// Optional: Use HSTS to prevent downgrade attacks
app.use(
  helmet.hsts({
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true,
  })
);

// Serve static frontend
app.use(express.static(path.join(__dirname, "public")));

// API route
app.use(express.json());
app.post("/api/data", (req, res) => {
  console.log("✅ Secure data received:", req.body);
  res.json({ status: "ok", received: req.body });
});

// Certs
const options = {
  key: fs.readFileSync("./certs/key.pem", "utf8"),
  cert: fs.readFileSync("./certs/cert.pem", "utf-8"),
};

https.createServer(options, app).listen(8443, () => {
  console.log("🔐 HTTPS server on https://localhost:8443");
});
