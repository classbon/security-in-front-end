import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

let comments = [];

app.get("/comments", (req, res) => {
  console.log("comments :", comments);

  res.json(comments);
});

app.post("/comments", (req, res) => {
  const { comment } = req.body;
  comments.push(comment); // اینجا هیچ فیلتری روی ورودی نیست! 😈
  res.json({ success: true });
});

app.listen(5000, () => console.log("Server running on port 5000"));
