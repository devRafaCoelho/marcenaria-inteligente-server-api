const validateSchema = (schema, property = "body") => (req, res, next) => {
  const { error, value } = schema.validate(req[property], { abortEarly: false });

  if (error) {
    return res.status(400).json({
      error: "Dados inválidos",
      details: error.details.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      })),
    });
  }

  req[property] = value;
  return next();
};

module.exports = validateSchema;
