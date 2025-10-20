// ============================
// ComeThru Backend (Stable)
// ============================
const express = require("express");
const http = require("http");
const cors = require("cors");

const app = express();
const server = http.createServer(app);

app.use(cors());               // allow frontend on another port
app.use(express.json());       // parse JSON bodies

// in-memory store
let messages = [];

// GET  all messages
app.get("/api/messages", (req, res) => {
  res.json(messages);
});

// POST a new message
app.post("/api/messages", (req, res) => {
  const { author, content } = req.body;
  if (!author || !content) {
    return res.status(400).json({ error: "Missing author or content" });
  }

  const newMessage = {
    id: Date.now(),
    author,
    content,
    time: new Date().toLocaleTimeString(),
  };

  messages.push(newMessage);
  console.log("💬 New message:", newMessage);
  res.status(201).json(newMessage);
});

// Always bind on all interfaces (avoids IPv4/IPv6 issues)
const PORT = process.env.PORT || 5001;
server.listen(PORT, "0.0.0.0", () =>
  console.log(`✅ ComeThru backend running on port ${PORT}`)
);


