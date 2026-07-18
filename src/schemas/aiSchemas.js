const Joi = require("joi");

const parseTextSchema = Joi.object({
  source: Joi.string()
    .valid("natural_language", "spreadsheet", "manual")
    .default("natural_language"),
  text: Joi.string().allow("").max(20000),
  rows: Joi.array().items(Joi.object()).max(500),
}).or("text", "rows");

module.exports = { parseTextSchema };
