const AiParseService = require("../services/AiParseService");

class AiController {
  async parse(req, res) {
    const result = await AiParseService.parse(req.body);
    return res.status(200).json(result);
  }

  async parseFile(req, res) {
    const result = await AiParseService.parseFile({
      source: req.body?.source,
      file: req.file,
    });
    return res.status(200).json(result);
  }
}

module.exports = AiController;
