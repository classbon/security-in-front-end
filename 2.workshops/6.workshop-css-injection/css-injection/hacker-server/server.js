// evil-server.ts
import express from "express";

import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const evil = express();
evil.use(express.static(path.join(__dirname, "public")));
evil.get("/steal", (req, res) => {
  console.log("🔥 Stolen data:", req.query);
  res.send("Data received");
});

evil.listen(4000, () => {
  console.log("🧠 Evil server on http://localhost:4000");
});
