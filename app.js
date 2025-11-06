const express = require('express');

const config = require("./config");
const app = express();
const productsRouter = require("./src");

// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Basic CORS support without external deps
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

// Products routes
app.use("/api/v1/products", productsRouter);

// Lightweight OpenAPI docs endpoint (JSON)
try {
  const swagger = require("./src/swagger.json");
  app.get("/api-docs", (req, res) => {
    res.json(swagger);
  });
} catch (_err) {
  // If swagger.json not present, skip docs route
}

// Error handling middleware
app.use((err, req, res, next) => {
  const status = err && err.statusCode ? err.statusCode : 500;
  const message = err && err.message ? err.message : "Internal Server Error";
  res.status(status).json({ STATUS: "ERROR", error: message });
});

const server = app.listen(config.PORT, () => {
  console.log('Listening on port', config.PORT);
});

module.exports = server;