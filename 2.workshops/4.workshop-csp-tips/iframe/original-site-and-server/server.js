const express = require("express");
const helmet = require("helmet");
const path = require("path");

const app = express();

// Apply Helmet to set X-Frame-Options header
// app.use(helmet.frameguard({ action: "deny" }));

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// Start the server on port 5500
app.listen(5533, () => {
  console.log("Server running on http://localhost:5533");
});
