const GRAINS = ["none", "length", "width"];

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

/**
 * Normaliza o payload cru da IA para o contrato da API.
 * Nunca confiamos no retorno cru: fazemos clamp, defaults e sanitização.
 */
const AiParseDto = (raw = {}) => {
  const parts = Array.isArray(raw.parts)
    ? raw.parts.map((p, i) => normalizePart(p, i))
    : [];

  return {
    project: {
      name: String(raw.project?.name || "Novo projeto").slice(0, 200),
      defaultThicknessMm: toNumber(raw.project?.defaultThicknessMm, 18),
      defaultMaterial: raw.project?.defaultMaterial || null,
    },
    parts,
    questions: Array.isArray(raw.questions)
      ? raw.questions.filter((q) => typeof q === "string").slice(0, 20)
      : [],
    assumptions: Array.isArray(raw.assumptions)
      ? raw.assumptions.filter((a) => typeof a === "string").slice(0, 20)
      : [],
    source: raw.source || null,
  };
};

function normalizePart(p = {}, index = 0) {
  return {
    name: String(p.name || `Peça ${index + 1}`).slice(0, 200),
    widthMm: clamp(toNumber(p.widthMm, 100), 1, 3000),
    heightMm: clamp(toNumber(p.heightMm, 100), 1, 3000),
    thicknessMm: clamp(toNumber(p.thicknessMm, 18), 1, 100),
    material: p.material ? String(p.material).slice(0, 200) : null,
    quantity: Math.max(1, parseInt(p.quantity, 10) || 1),
    grain: GRAINS.includes(p.grain) ? p.grain : "none",
    edges: {
      top: !!p.edges?.top,
      bottom: !!p.edges?.bottom,
      left: !!p.edges?.left,
      right: !!p.edges?.right,
    },
    notes: p.notes ? String(p.notes).slice(0, 500) : "",
    confidence:
      typeof p.confidence === "number" ? clamp(p.confidence, 0, 1) : null,
  };
}

function toNumber(value, fallback) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

module.exports = { AiParseDto };
