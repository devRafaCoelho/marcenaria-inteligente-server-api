const AppError = require("../utils/AppError");
const logger = require("../config/logger");

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, _req, res, _next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.message,
      details: err.details || undefined,
    });
  }

  if (err?.code === "LIMIT_FILE_SIZE") {
    return res.status(413).json({ error: "Arquivo excede o tamanho máximo permitido" });
  }

  logger.error(err);
  return res.status(500).json({ error: "Erro interno do servidor" });
};

module.exports = errorHandler;
