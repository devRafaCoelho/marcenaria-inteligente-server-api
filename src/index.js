require("dotenv").config();

const app = require("./app");
const env = require("./config/env");
const logger = require("./config/logger");

app.listen(env.PORT, () => {
  logger.info(
    `[marcenaria-inteligente-server-api] rodando na porta ${env.PORT} | IA: ${
      env.AI_MOCK ? "mock" : "live"
    }`,
  );
});
