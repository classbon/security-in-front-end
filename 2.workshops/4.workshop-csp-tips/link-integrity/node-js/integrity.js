const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

function generateIntegrityHash(filePath) {
    const fileBuffer = fs.readFileSync(filePath);
    const hash = crypto.createHash('sha384').update(fileBuffer).digest('base64');
    return `sha384-${hash}`;
}

const filePath = path.join(__dirname, 'x.min.js'); // Adjust the path if necessary
const integrityHash = generateIntegrityHash(filePath);
console.log(integrityHash);