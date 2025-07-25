const http = require("http");
const fs = require("fs");
const crypto = require("crypto");

// Load private key
const privateKey = fs.readFileSync("./private.pem", "utf8");

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/submit") {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const encrypted = Buffer.concat(chunks);
      console.log("[server] ", encrypted);

      const decrypted = crypto.privateDecrypt(privateKey, encrypted);
      console.log("Decrypted message:", decrypted.toString());

      res.writeHead(200);
      res.end("Message received and decrypted");
    });
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(4000, () => {
  console.log("Server listening on http://localhost:4000");
});
