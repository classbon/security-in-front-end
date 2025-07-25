const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let filePath = '.' + req.url;
    if (filePath === './') filePath = './index.html';

    const extname = path.extname(filePath);
    let contentType = 'text/html';
    
    // Deliberately serving the PNG file with JavaScript MIME type
    if (filePath === './malicious.png') {
        contentType = 'application/javascript'; // Wrong MIME type
        // Omit the nosniff header for this file to allow the attack
    } else {
        // For other files, you can add nosniff if you want to compare
        res.setHeader('X-Content-Type-Options', 'nosniff');
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            if(err.code == 'ENOENT') {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(500);
                res.end('Server error');
            }
        } else {
            res.writeHead(200, { 
                'Content-Type': contentType,
                // Note: We're omitting 'X-Content-Type-Options' for the PNG file
            });
            res.end(content, 'utf-8');
        }
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
    console.log(`Access the test page at http://localhost:${PORT}/index.html`);
});