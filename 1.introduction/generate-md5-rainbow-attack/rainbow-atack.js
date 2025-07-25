const fs = require("fs");
const crypto = require("crypto");

const output = ["Number\tMD5"]; // Excel loves tab-separated

for (let i = 1000; i <= 9999; i++) {
  const numberStr = i.toString();
  const hash = crypto.createHash("md5").update(numberStr).digest("hex");
  output.push(`${numberStr}\t${hash}`);
}

// Join all lines and write to file
fs.writeFileSync("md5-list.txt", output.join("\n"));

console.log("✅ md5-list.txt generated.");
