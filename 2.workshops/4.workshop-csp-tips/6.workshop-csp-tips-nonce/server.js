import express from "express";
import crypto from "crypto";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use("/public", express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
    const nonce = crypto.randomBytes(16).toString("base64");

    let cspValue = `default-src 'self' 'unsafe-inline'; script-src 'self' 'nonce-${nonce}'; style-src 'self' 'nonce-${nonce}';`

    // Set CSP header with nonce
    res.setHeader("Content-Security-Policy", cspValue);
    console.log("[nonce]", nonce);
    // Serve HTML with nonce injected
    res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>Nonce in Action</title>

      <!-- External style with nonce -->
      <link rel="stylesheet" href="/public/style.css" nonce="${nonce}">

      <!-- Inline style with nonce -->
      <style nonce="${nonce}">
        body { font-family: sans-serif; }
        .inline-style { color: green; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>✅ CSP with Nonce Demo</h1>
      <p class="inline-style">This inline style works because it has the correct nonce.</p>

      <!-- External script with nonce -->
      <script src="/public/app.js" nonce="${nonce}"></script>

      <!-- Inline script with nonce -->
      <script nonce="${nonce}">
        console.log("✅ Inline script ran — nonce matched.");
      </script>

      <img src="23r4"  onerror='alert(11111)' nonce="${nonce}"/>
      <!-- This script will FAIL (no nonce) -->
      <script nonce="${nonce}" >
      
        console.log("❌ This inline script will be blocked by CSP.");
      </script>
    </body>
    </html>
  `);
});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
