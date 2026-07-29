# BizLens AI Backend

Express API for business idea analysis.

For full setup, API docs, and troubleshooting, see the [project README](../../README.md).

## Local development

```bash
npm install
cp .env.example .env
npm start
```

API base URL: [http://localhost:5000](http://localhost:5000)

## Scripts

- `npm start` — run the server
- `npm run dev` — run with nodemon for auto-reload

## Endpoints

- `GET /` — API status
- `GET /health` — health check
- `POST /api/analysis` — analyze a business idea

See the [API reference](../../README.md#api-reference) in the root README for request and response formats.
