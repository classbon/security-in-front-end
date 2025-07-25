const http = require("http");
const fs = require("fs");
const crypto = require("crypto");

// Load public key
const publicKey = fs.readFileSync("./public.pem", "utf8");

// Encrypt message
const plaintext = "super_secret_password";
const encrypted = crypto.publicEncrypt(publicKey, Buffer.from(plaintext));

console.log("client", encrypted);

const options = {
  hostname: "localhost",
  port: 4000,
  path: "/submit",
  method: "POST",
  headers: {
    "Content-Type": "application/octet-stream",
    "Content-Length": encrypted.length,
  },
};

const req = http.request(options, (res) => {
  console.log("Server response status:", res.statusCode);
  res.on("data", (chunk) => {
    console.log("Response:", chunk.toString());
  });
});

req.write(encrypted);
req.end();
