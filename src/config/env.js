const Joi = require("joi");

const schema = Joi.object({
  NODE_ENV: Joi.string()
    .valid("development", "production", "test")
    .default("development"),
  PORT: Joi.number().default(3001),
  CORS_ORIGIN: Joi.string().default("http://localhost:5173"),

  // IA — segredo do servidor
  AI_MOCK: Joi.boolean()
    .truthy("true")
    .falsy("false")
    .default(false),
  AI_API_KEY: Joi.string().allow("").default(""),
  AI_BASE_URL: Joi.string().uri().default("https://api.openai.com/v1"),
  AI_MODEL: Joi.string().default("gpt-4o-mini"),
  AI_MAX_TOKENS: Joi.number().default(2000),

  // Upload
  STORAGE_DIR: Joi.string().default("./uploads"),
  MAX_UPLOAD_MB: Joi.number().default(15),
})
  .unknown(true)
  // Em produção, ou tem chave, ou está explicitamente em modo mock.
  .custom((value, helpers) => {
    if (value.NODE_ENV === "production" && !value.AI_MOCK && !value.AI_API_KEY) {
      return helpers.message("AI_API_KEY é obrigatória em produção (ou defina AI_MOCK=true)");
    }
    return value;
  });

const { value, error } = schema.validate(process.env);

if (error) {
  throw new Error(`Config inválida: ${error.message}`);
}

module.exports = value;
