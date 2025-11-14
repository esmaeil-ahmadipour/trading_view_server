const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const { CandleService } = require("./services/candleService");

const app = express();
const service = new CandleService();

// Allow CORS (for Flutter Web)
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

// Create HTTP server
const server = http.createServer(app);

// Create WebSocket server
const wss = new WebSocket.Server({
  server,
  path: "/ws",
});

// Client connections
wss.on("connection", (ws) => {
  console.log("Client connected");

  // send seed once
  const seed = service.generateSeed(200, 100);
  ws.send(JSON.stringify({ type: "seed", data: seed }));

  let last = seed[seed.length - 1];

  // Streaming updates
  const interval = setInterval(() => {
    if (Math.random() < 0.7) {
      last = service.updateLast(last);
      ws.send(JSON.stringify({ type: "update", data: last }));
    } else {
      last = service.newCandleFrom(last);
      ws.send(JSON.stringify({ type: "new", data: last }));
    }
  }, 900);

  ws.on("close", () => {
    console.log("Client disconnected");
    clearInterval(interval);
  });
});

// Start server
server.listen(3000, () => {
  console.log("HTTP server running on http://localhost:3000");
  console.log("WS server running on ws://localhost:3000/ws");
});
