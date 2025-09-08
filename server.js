const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// File path for storage
const DATA_FILE = path.join(__dirname, "sessions.json");

// Helper: Load sessions
function loadSessions() {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Helper: Save sessions
function saveSessions(sessions) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(sessions, null, 2));
}

// GET all sessions
app.get("/api/sessions", (req, res) => {
  const sessions = loadSessions();
  res.json(sessions);
});

// POST create new session
app.post("/api/sessions", (req, res) => {
  const { name, instruments } = req.body;

  if (!name || !instruments) {
    return res.status(400).json({ error: "Name and instruments are required" });
  }

  const sessions = loadSessions();
  const newSession = {
    id: sessions.length + 1,
    name,
    instruments,
  };

  sessions.push(newSession);
  saveSessions(sessions);

  res.status(201).json(newSession);
});

// Root check
app.get("/", (req, res) => {
  res.send("Mixjammer backend with persistent storage is running!");
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
