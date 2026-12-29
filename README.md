# FPL Matchweek Analyst

Football intelligence prototype that turns Fantasy Premier League matchweek data and optional manager notes into a structured review. The repository contains a working implementation of the workflow components, not a verified live service.

## Product and architecture

- Static HTML/CSS/JavaScript interface submits an analysis and polls its status.
- Cloudflare Worker orchestrates official FPL data retrieval, KV caching, prompt construction, and Workers AI inference (currently Meta Llama 3.1 70B Instruct).
- Output is checked against a partial structured schema with a repair helper, then stored in D1 for historical review.
- The three result sections cover matchweek review, tactical takeaways and transfer suggestions.

The validator is a structural check, not proof that recommendations are correct. Player-name grounding, numerical correctness and stronger schema checks remain evaluation work.

## Offline smoke tests

From the repository root, with Node.js 24 (tested):

```bash
cd "FPL Matchweek Analyst"
node --test tests/prompt.test.js
```

This uses synthetic objects and Node's built-in test runner. No Cloudflare credentials, API requests, AI inference or database access are required.

## Local exploration

The actual application and lockfile are inside `FPL Matchweek Analyst/`; do not install from the repository root. After reviewing the checkout and configuring **separate test resources** rather than existing bindings:

```bash
cd "FPL Matchweek Analyst"
npm ci
npm run dev
```

The Worker requires D1 (`DB`), KV (`FPL_CACHE`), Workers AI (`AI`) and the workflow (`ANALYZE_WORKFLOW`). Review `wrangler.toml` and `db/schema.sql` before connecting anything. Local development alone does not guarantee that remote AI calls or FPL API requests are disabled. The offline tests above are the safe starting point.

## Source map

| Path (inside application folder) | Purpose |
| --- | --- |
| `frontend/` | Input, status polling and results |
| `worker/src/index.js` | API routes |
| `worker/workflows/analyze.js` | Multi-step analysis |
| `worker/utils/` | FPL retrieval, prompts, retries and storage |
| `db/schema.sql` | Analysis records |

API routes: `POST /analyze` (manager ID, gameweek, optional notes), `GET /gameweek/:id`, `GET /execution/:id`.

## Review checklist

- [ ] Clean-checkout install and integration test with synthetic inputs and isolated bindings.
- [ ] Verify authorization, retention and handling of user notes before any public service.
- [ ] Test data provenance, prompt injection resistance, factual accuracy and failure paths.
- [ ] Review and remove generated dependency/cache artifacts from tracking in a separate approved change; ignoring them does not remove existing copies or history.
- [ ] Establish reproducible evaluation and deployment procedures before making availability or performance claims.

No live deployment or version-specific adoption metrics are asserted here.
