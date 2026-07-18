const env = require("../config/env");
const logger = require("../config/logger");
const AppError = require("../utils/AppError");
const { SYSTEM_PROMPT, buildUserPrompt } = require("../constants/prompts");
const { mockPayload } = require("./aiMock");

/**
 * Fala com a API de IA (compatível com o formato OpenAI Chat Completions).
 * A chave vive APENAS aqui, no ambiente do servidor — nunca vai para o front.
 */
class AiCollector {
  async extractParts({ source, text, rows, imageBase64, mimeType }) {
    if (env.AI_MOCK) {
      logger.debug("[AiCollector] AI_MOCK ativo — retornando payload de exemplo");
      return mockPayload({ source, text, rows });
    }

    if (!env.AI_API_KEY) {
      throw new AppError(
        "IA não configurada. Defina AI_API_KEY ou use AI_MOCK=true.",
        500,
      );
    }

    const content = this.buildContent({ source, text, rows, imageBase64, mimeType });

    let response;
    try {
      response = await fetch(`${env.AI_BASE_URL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${env.AI_API_KEY}`,
        },
        body: JSON.stringify({
          model: env.AI_MODEL,
          temperature: 0.1,
          max_tokens: env.AI_MAX_TOKENS,
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            { role: "user", content },
          ],
        }),
      });
    } catch (err) {
      throw new AppError("Falha de conexão com a IA", 502, { message: err.message });
    }

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      logger.error(`[AiCollector] IA respondeu ${response.status}: ${detail}`);
      throw new AppError("A IA retornou um erro", 502, { status: response.status });
    }

    const data = await response.json();
    const raw = data?.choices?.[0]?.message?.content;

    if (!raw) throw new AppError("Resposta vazia da IA", 502);

    try {
      return JSON.parse(raw);
    } catch {
      throw new AppError("A IA não retornou um JSON válido", 502);
    }
  }

  buildContent({ source, text, rows, imageBase64, mimeType }) {
    const prompt = buildUserPrompt({ source, text, rows });

    // Entrada com imagem/desenho: usa o formato multimodal (content em array).
    if (imageBase64) {
      const dataUrl = `data:${mimeType || "image/png"};base64,${imageBase64}`;
      return [
        { type: "text", text: prompt },
        { type: "image_url", image_url: { url: dataUrl } },
      ];
    }

    return prompt;
  }
}

module.exports = new AiCollector();
