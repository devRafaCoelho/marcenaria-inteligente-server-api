const XLSX = require("xlsx");

/**
 * Converte um buffer de Excel/CSV em linhas normalizadas (array de objetos).
 * Não interpreta o significado das colunas — isso é papel da IA.
 * Apenas entrega os dados tabulares para o prompt.
 */
function parseSpreadsheetBuffer(buffer) {
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const firstSheetName = workbook.SheetNames[0];
  if (!firstSheetName) return [];

  const sheet = workbook.Sheets[firstSheetName];
  const rows = XLSX.utils.sheet_to_json(sheet, { defval: null, raw: true });

  // Limita para proteger o prompt de planilhas gigantes.
  return rows.slice(0, 500);
}

module.exports = { parseSpreadsheetBuffer };
