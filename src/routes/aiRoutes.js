const express = require("express");
const AiController = require("../controllers/AiController");
const validateSchema = require("../middlewares/validateSchema");
const uploadMedia = require("../middlewares/uploadMedia");
const { parseTextSchema } = require("../schemas/aiSchemas");
const asyncHandler = require("../utils/asyncHandler");

const setAiRoutes = (app) => {
  const router = express.Router();
  const controller = new AiController();

  router.post(
    "/ai/parse",
    validateSchema(parseTextSchema),
    asyncHandler(controller.parse.bind(controller)),
  );

  router.post(
    "/ai/parse-file",
    uploadMedia.single("file"),
    asyncHandler(controller.parseFile.bind(controller)),
  );

  app.use("/api", router);
};

module.exports = setAiRoutes;
