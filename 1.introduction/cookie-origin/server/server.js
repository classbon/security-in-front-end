const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const app = express();
const port = 8500;

// Use cookie-parser middleware to parse cookies
app.use(cookieParser());
const corsOptions = {
  origin: (origin, callback) => {
    callback(null, true);
  },
  credentials: true, // Allow credentials (cookies) to be sent
};

app.use(cors(corsOptions)); // Apply CORS configuration globally// Log the cookies from the request
app.get("/", (req, res) => {
  console.log("[/] Cookies sent with request:", req.headers.cookie);

  res.send("Cookies logged on server");
});

app.get("/admin", (req, res) => {
  console.log("[/admin] Cookies sent with request:", req.headers.cookie);
  res.send("Admin route cookie log done.");
});
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
