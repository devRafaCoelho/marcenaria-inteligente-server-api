# Marcenaria Inteligente — Server API

API que interpreta projetos de marcenaria (texto, planilha ou desenho) com IA e retorna uma
**lista de peças estruturada** + perguntas de validação. Os cálculos de plano de corte e custo
ficam no client; aqui mora apenas a parte que depende de segredo (a chave da IA).

## Requisitos

- Node.js 20+

## Rodando

```bash
npm install
cp .env.example .env   # no Windows: copy .env.example .env
npm run dev
```

Por padrão o `.env.example` vem com `AI_MOCK=true`, então a API responde com um projeto de
exemplo **sem precisar de chave**. Para usar IA de verdade, defina `AI_MOCK=false` e `AI_API_KEY`.

## Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/health` | Status |
| POST | `/api/ai/parse` | Interpreta `{ source, text }` ou `{ source: "spreadsheet", rows }` |
| POST | `/api/ai/parse-file` | Interpreta arquivo (`multipart/form-data`, campo `file`): imagem, PDF ou planilha |

### Exemplo

```bash
curl -X POST http://localhost:3001/api/ai/parse \
  -H "Content-Type: application/json" \
  -d '{"source":"natural_language","text":"armário 2 portas 800x700x350 MDF 18mm"}'
```

## Segurança da chave

`AI_API_KEY` vive **apenas** no ambiente do servidor. Nunca use prefixo `VITE_` nem exponha a
chave no client — variáveis do Vite são embutidas no bundle e ficam visíveis no navegador.

## Estrutura

```
src/
├── app.js / index.js        # bootstrap Express
├── config/                  # env, logger
├── routes/                  # aiRoutes
├── controllers/             # AiController
├── services/                # AiParseService
├── collectors/              # AiCollector (+ mock)
├── dto/v1/                  # normalização da saída
├── schemas/                 # validação Joi
├── middlewares/             # validateSchema, uploadMedia, errorHandler
├── constants/               # prompts
└── utils/                   # AppError, asyncHandler, spreadsheet
```

Próximas fases (ver `../BACKEND.md`): PostgreSQL, autenticação JWT, projetos salvos,
catálogos e módulo financeiro.
