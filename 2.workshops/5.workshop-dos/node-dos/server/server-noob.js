// bad-server.js
import express from "express";

const app = express();
const PORT = 7000;

app.use(express.json());

// ❌ Blocking function – based on user input
function heavyComputation(ms) {
    const start = Date.now();
    while (Date.now() - start < ms) {
        // blocking the event loop — simulates "bad logic"
    }
}

// ❌ Vulnerable endpoint: uses user input to control blocking
app.post("/process", (req, res) => {
    const { delay } = req.body;

    if (typeof delay !== "number") {
        return res.status(400).send("Invalid input: 'delay' must be a number");
    }

    console.log(`Received request with delay=${delay}ms`);

    // heavyComputation(delay); // 🧨 User-controlled blocking

    // res.send(`Simulated work done after ${delay}ms`);

    // ✅ Non-blocking version (uses event loop)
    setTimeout(() => {
        heavyComputation(delay);
        res.send(`Responded after ${delay}ms (non-blocking)`);
    }, delay);

});

// ✅ Fast safe endpoint
app.get("/fast", (req, res) => {
    res.send("Fast response ✅");
});

app.listen(PORT, () => {
    console.log(`🚀 Vulnerable server running at http://localhost:${PORT}`);
});
