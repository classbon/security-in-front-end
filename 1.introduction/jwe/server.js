require("dotenv").config();
const express = require("express");
const fs = require("fs");
const cors = require("cors");
const {
  importSPKI,
  importPKCS8,
  CompactEncrypt,
  compactDecrypt,
} = require("jose");

const app = express();
app.use(cors());
app.use(express.json());

// Load key paths from .env
const publicKeyPath = process.env.PUBLIC_KEY_PATH || "keys/public.key";
const privateKeyPath = process.env.PRIVATE_KEY_PATH || "keys/private.key";

let publicKey, privateKey;

// Load public/private key once
(async () => {
  const publicPem = fs.readFileSync(publicKeyPath, "utf8");
  const privatePem = fs.readFileSync(privateKeyPath, "utf8");

  publicKey = await importSPKI(publicPem, "RSA-OAEP");
  privateKey = await importPKCS8(privatePem, "RSA-OAEP");
})();

// Utility
function encodePayload(payload) {
  return new TextEncoder().encode(JSON.stringify(payload));
}

app.post("/login", async (req, res) => {
  const { username } = req.body;
  const payload = {
    username,
    role: "admin",
    iat: Math.floor(Date.now() / 1000),
  };

  const encrypted = await new CompactEncrypt(encodePayload(payload))
    .setProtectedHeader({ alg: "RSA-OAEP", enc: "A256GCM" })
    .encrypt(publicKey);

  res.json({ token: encrypted });
});

app.get("/profile", async (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).send("Missing Authorization");

  const token = auth.split(" ")[1];

  try {
    const { plaintext } = await compactDecrypt(token, privateKey);
    const payload = JSON.parse(new TextDecoder().decode(plaintext));
    res.json({ payload });
  } catch (e) {
    console.error(e);
    res.status(401).send("Invalid or expired token");
  }
});

app.listen(4000, () => {
  console.log("✅ Server running at http://localhost:4000");
});
