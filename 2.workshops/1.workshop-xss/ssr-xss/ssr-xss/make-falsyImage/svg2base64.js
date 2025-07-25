const fs = require("fs");

const svg = fs.readFileSync("red-alert.svg", "utf8");
const base64 = Buffer.from(svg).toString("base64");

console.log("data:image/svg+xml;base64," + base64);
