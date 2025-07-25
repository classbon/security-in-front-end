// server.js
import express from "express";
import rateLimit from "express-rate-limit";

const app = express();
const PORT = 8800;

// 🔐 Create rate limiter middleware
const limiter = rateLimit({
    windowMs: 1000,       // 1 second
    max: 30,              // Limit each IP to 30 requests per window
    standardHeaders: true, // Return rate limit info in headers
    legacyHeaders: false,  // Disable deprecated headers
    message: "❌ Too many requests — please wait a moment.",
});

// ✅ Apply rate limiter to /get-product route
app.get("/get-product", limiter, (req, res) => {
    console.log(`✅ Request from ${req.ip} allowed`);
    res.send("🛍️ Product info");
});

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});
