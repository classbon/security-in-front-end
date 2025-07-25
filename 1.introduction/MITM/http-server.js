const http = require("http");

http
  .createServer((req, res) => {
    console.log("🛑 HTTP request intercepted:", req.url);
    res.writeHead(301, {
      Location: `https://${req.headers.host.replace(":8080", ":8443")}${
        req.url
      }`,
    });
    res.end();
  })
  .listen(8080, () => {
    console.log("🚨 HTTP server on http://localhost:8080 (redirects to HTTPS)");
  });
