const express = require("express");
const cors = require("cors");
const env = require("./config/env");
const setRoutes = require("./routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json({ limit: "5mb" }));

app.get("/health", (_req, res) => res.json({ status: "ok", ai: env.AI_MOCK ? "mock" : "live" }));

setRoutes(app);

app.use(errorHandler);

module.exports = app;
