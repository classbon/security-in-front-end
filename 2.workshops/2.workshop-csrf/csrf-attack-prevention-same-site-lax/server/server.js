import express from "express";
import cookieParser from "cookie-parser";
import path from "path";
import cors from "cors";
import crypto from "crypto";

const app = express();
const PORT = 9000;

app.use(cors("*"));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static("public"));

// Middleware: Origin check
app.use((req, res, next) => {
  const origin = req.get("Origin");
  console.log(origin);

  if (req.method === "POST" && origin !== "http://victim.ir:9000") {
    // return res.status(403).send("❌ Forbidden: Invalid Origin");
  }
  next();
});

// Generate CSRF token
function generateCSRFToken() {
  return crypto.randomBytes(24).toString("hex");
}

// Simulate login (set a cookie)
app.get("/login", (req, res) => {
  res.cookie("auth_token", "securetoken", { httpOnly: false, sameSite: "strict", domain: "victim.ir" });

  res.send(`
    <html>
      <head>
        <title>Login Success</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background: #f0f8ff;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 100vh;
          }
          .container {
            background: white;
            padding: 20px 40px;
            border-radius: 10px;
            box-shadow: 0 4px 10px rgba(0,0,0,0.1);
            text-align: center;
          }
          button {
            padding: 10px 20px;
            background-color: #4CAF50;
            color: white;
            font-size: 16px;
            border: none;
            border-radius: 5px;
            margin-top: 20px;
            cursor: pointer;
          }
          button:hover {
            background-color: #45a049;
          }
        </style>
      </head>
      <body>
        <div class="container">
          <h2>✅ Logged in! auth_token cookie set.</h2>
          <form action="/form" method="GET">
            <button type="submit">Go to Transfer Form</button>
          </form>
        </div>
      </body>
    </html>
  `);
});

// Show transfer form with CSRF token
app.get("/form", (req, res) => {
  const csrfToken = generateCSRFToken();
  res.cookie("csrf_token", csrfToken, { httpOnly: true, });

  res.send(`
    <html>
      <head>
        <title>Transfer Money</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            background-color: #f9f9f9;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
          }
          .form-container {
            background: white;
            padding: 30px 50px;
            border-radius: 12px;
            box-shadow: 0 6px 12px rgba(0,0,0,0.1);
            text-align: center;
          }
          input[type="number"],
          input[type="hidden"] {
            padding: 10px;
            width: 100%;
            font-size: 16px;
            margin-bottom: 20px;
            border: 1px solid #ccc;
            border-radius: 6px;
          }
          button {
            padding: 10px 25px;
            font-size: 16px;
            background-color: #2196F3;
            color: white;
            border: none;
            border-radius: 6px;
            cursor: pointer;
          }
          button:hover {
            background-color: #1976D2;
          }
        </style>
      </head>
      <body>
        <div class="form-container">
          <h2>💸 Transfer Money</h2>
          <form action="/transfer-money" method="POST">
            <input type="number" name="amount" placeholder="Enter amount" required />
            <input type="hidden" name="csrf_token" value="${csrfToken}" />
            <button type="submit">Transfer</button>
          </form>
        </div>
      </body>
    </html>
  `);
});

// Handle transfer with both CSRF protections
app.post("/transfer-money", (req, res) => {
  const { amount, csrf_token } = req.body;
  const auth = req.cookies.auth_token;
  const csrfCookie = req.cookies.csrf_token;

  if (auth !== "securetoken") {
    return res.status(403).send("❌ Forbidden: Not authenticated");
  }

  if (!csrf_token || csrf_token !== csrfCookie) {
    return res.status(403).send("❌ CSRF Token Mismatch");
  }

  res.send(`
    <html>
      <head>
        <title>Success</title>
      </head>
      <body style="font-family:sans-serif; text-align:center; margin-top:100px;">
        <h2>✅ Successfully transferred ${amount}!</h2>
      </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`🚀 App running at http://localhost:${PORT}`);
});
