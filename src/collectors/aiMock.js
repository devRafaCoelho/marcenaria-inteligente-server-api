/**
 * Payload de exemplo usado quando AI_MOCK=true.
 * Permite testar todo o fluxo (preview, corte, custo, 3D) sem chave de IA.
 * Representa um armário simples de 2 portas.
 */
function mockPayload({ source, text } = {}) {
  return {
    project: {
      name: text ? text.slice(0, 60) : "Armário 2 portas (exemplo)",
      defaultThicknessMm: 18,
      defaultMaterial: "MDF Branco",
    },
    parts: [
      {
        name: "Lateral",
        widthMm: 350,
        heightMm: 700,
        thicknessMm: 18,
        material: "MDF Branco",
        quantity: 2,
        grain: "length",
        edges: { top: false, bottom: false, left: false, right: true },
        notes: "Furação para dobradiça",
        confidence: 0.9,
      },
      {
        name: "Base/Tampo",
        widthMm: 764,
        heightMm: 350,
        thicknessMm: 18,
        material: "MDF Branco",
        quantity: 2,
        grain: "width",
        edges: { top: false, bottom: false, left: false, right: true },
        notes: "",
        confidence: 0.85,
      },
      {
        name: "Prateleira",
        widthMm: 760,
        heightMm: 340,
        thicknessMm: 18,
        material: "MDF Branco",
        quantity: 1,
        grain: "width",
        edges: { top: false, bottom: false, left: false, right: true },
        notes: "",
        confidence: 0.8,
      },
      {
        name: "Fundo",
        widthMm: 800,
        heightMm: 700,
        thicknessMm: 6,
        material: "MDF Branco",
        quantity: 1,
        grain: "none",
        edges: { top: false, bottom: false, left: false, right: false },
        notes: "Encaixado em rebaixo",
        confidence: 0.7,
      },
      {
        name: "Porta",
        widthMm: 398,
        heightMm: 700,
        thicknessMm: 18,
        material: "MDF Branco",
        quantity: 2,
        grain: "length",
        edges: { top: true, bottom: true, left: true, right: true },
        notes: "Portas de sobrepor",
        confidence: 0.75,
      },
    ],
    questions: [
      "As portas são de sobrepor ou embutidas? (assumi sobrepor)",
      "Confirmar fundo de 6mm encaixado em rebaixo?",
      "Qual o sentido do veio desejado nas portas?",
    ],
    assumptions: [
      "Folga de 3mm entre as portas",
      "Chapa padrão 2750x1840mm",
    ],
    source: source || "mock",
  };
}

module.exports = { mockPayload };
