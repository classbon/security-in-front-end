const express = require("express");
const fs = require("fs");
const path = require("path");
const bodyParser = require("body-parser");
const app = express();
const PORT = 5173;

app.use(bodyParser.urlencoded({ extended: true }));

const MSGS_FILE = path.join(__dirname, "msgs.json");

// Serve static files (like CSS)
app.use(express.static(path.join(__dirname, "views")));

app.get("/", (req, res) => {
  const msgs = JSON.parse(fs.readFileSync(MSGS_FILE, "utf-8"));
  let msgList = msgs.map((m) => `<div class="message">${m}</div>`).join("\n");
  res.send(`
    <html>
      <head>
        <title>XSS Demo</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            max-width: 600px;
            margin: auto;
            padding: 20px;
            background: #f0f0f0;
          }
          h1 { text-align: center; }
          textarea {
            width: 100%;
            height: 100px;
            font-size: 16px;
            margin-bottom: 10px;
          }
          .message {
            background: white;
            padding: 10px;
            margin: 10px 0;
            border-left: 4px solid #007bff;
            word-wrap: break-word;
          }
        </style>
      </head>
      <body>


        <h1>💣 XSS Demo 💣</h1>
        <form method="POST" action="/">
          <textarea name="msg" placeholder="Write something... including scripts 👀"></textarea><br/>
          <button type="submit">Submit</button>
        </form>
        <h2>Messages:</h2>
        ${msgList}
      </body>
    </html>
  `);
});

app.post("/", (req, res) => {
  const msg = req.body.msg;
  const msgs = JSON.parse(fs.readFileSync(MSGS_FILE, "utf-8"));
  msgs.push(msg);
  fs.writeFileSync(MSGS_FILE, JSON.stringify(msgs, null, 2));
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
