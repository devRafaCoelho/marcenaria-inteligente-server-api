const AiCollector = require("../collectors/AiCollector");
const { AiParseDto } = require("../dto/v1/projectDto");
const { parseSpreadsheetBuffer } = require("../utils/spreadsheet");
const AppError = require("../utils/AppError");

class AiParseService {
  /**
   * Entrada por texto ou planilha (linhas já extraídas no front).
   */
  async parse({ source, text, rows }) {
    const raw = await AiCollector.extractParts({ source, text, rows });
    return this.finalize(raw, source);
  }

  /**
   * Entrada por arquivo: imagem/PDF (visão) ou planilha (parse local).
   */
  async parseFile({ source, file }) {
    if (!file) throw new AppError("Nenhum arquivo enviado", 400);

    const isSpreadsheet =
      file.mimetype.includes("spreadsheet") ||
      file.mimetype.includes("excel") ||
      file.mimetype === "text/csv";

    if (isSpreadsheet) {
      const rows = parseSpreadsheetBuffer(file.buffer);
      if (!rows.length) throw new AppError("Planilha vazia ou ilegível", 422);
      const raw = await AiCollector.extractParts({ source: "spreadsheet", rows });
      return this.finalize(raw, "spreadsheet");
    }

    // Imagem ou PDF → IA multimodal (visão).
    const imageBase64 = file.buffer.toString("base64");
    const raw = await AiCollector.extractParts({
      source: source || "drawing_image",
      imageBase64,
      mimeType: file.mimetype,
    });
    return this.finalize(raw, source || "drawing_image");
  }

  finalize(raw, source) {
    const dto = AiParseDto({ ...raw, source: raw.source || source });

    if (!dto.parts.length && !dto.questions.length) {
      throw new AppError("Não foi possível interpretar o projeto", 422);
    }

    return dto;
  }
}

module.exports = new AiParseService();
