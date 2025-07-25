// server.ts
import { log } from "console";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  console.log("req.query.message", req.query.message);

  const message = req.query.message || "Hello, user!";
  res.send(`
    <html>
      <head>
        <title>CSS Injection Demo</title>
        <style>
          .user-message::before {
            content: "${message}";
          }
           
        </style>
      </head>
      <body>
        <h1 class="user-message"></h1>
        <div>Hello world <div>
      </body>
    </html>
  `);
});

app.get("/css", (req, res) => {
  // const css = req.query.css || "";
  res.send(`
      <html>
        <head>
          <link rel="stylesheet"  href="http://localhost:4000/bootstrap.css">
        </head>
        <body>
          <h1>Welcome to vulnerable site</h1>
          <p>Try CSS injection via URL param</p>
        </body>
      </html>
    `);
});

app.listen(PORT, () => {
  console.log(`⚠️ CSS Injection server running at http://localhost:${PORT}`);
});

// working payload
// http://localhost:3000/?message=kjih%22;%20color:red;}/*

/* 
 /css payload 
 http://localhost:3000/css/?css=body%20*%20%7B%20display%3A%20none%20!important%3B%20%7D%0Abody%3A%3Abefore%20%7B%0A%20%20content%3A%20%22%22%3B%0A%20%20position%3A%20fixed%3B%0A%20%20top%3A%200%3B%20left%3A%200%3B%20right%3A%200%3B%20bottom%3A%200%3B%0A%20%20background%3A%20url(%27http%3A%2F%2Flocalhost%3A4000%2F1.png%27)%20no-repeat%20center%20center%3B%0A%20%20background-size%3A%20cover%3B%0A%20%20z-index%3A%209999%3B%0A%7D
 */
