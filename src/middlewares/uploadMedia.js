const multer = require("multer");
const env = require("../config/env");

const ALLOWED_MIME = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-excel",
  "text/csv",
];

// Mantém o arquivo em memória — repassamos o buffer direto para a IA / parser.
const storage = multer.memoryStorage();

const uploadMedia = multer({
  storage,
  limits: { fileSize: env.MAX_UPLOAD_MB * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME.includes(file.mimetype)) return cb(null, true);
    return cb(new Error("Tipo de arquivo não suportado"));
  },
});

module.exports = uploadMedia;
