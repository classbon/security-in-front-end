// server.js
import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());



const safeRegex = /^a+$/;
const vulnerableRegex = /(a+)+$/;

app.post("/check-email", (req, res) => {
    const { email } = req.body;

    const start = performance.now();

    const isValid = vulnerableRegex.test(email);

    const duration = performance.now() - start;
    const start_safe = performance.now();

    const isValid_safe = safeRegex.test(email);
    const duration_safe = performance.now() - start_safe;


    console.log(`Unsafe Checked "${email}" in ${duration.toFixed(2)}ms → ${isValid ? "✅ valid" : "❌ invalid"}`);
    console.log(`Safe Checked "${email}" in ${duration_safe.toFixed(2)}ms → ${isValid_safe ? "✅ valid" : "❌ invalid"}`);

    res.json({
        isValid,
        timeTaken: duration.toFixed(2),
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server listening at http://localhost:${PORT}`);
});
