const express = require("express");

const app = express();

// Middleware (optional for now)
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("API Running...");
});

module.exports = app;