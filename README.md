# Nestlancer Operator Console (`nestlancer-ui-admin`)

Fixture-driven **admin / operator dashboard** prototype for the Nestlancer platform — all **25 console families F01–F25** (`/login` … `/audit`). It is the **operator** surface: every client, every record, money ops, content, system config and audit. It is **not** the client portal.

> **Scaffold status (27 Dec 2026):** the project is scaffolded, but **`src/` does not exist yet** — pages are added in the build step. `npm run dev` will serve the informational `index.html` until then. `npm run validate` checks the design/manifest/docs artefacts.

## What this is, and is not

| | Operator console (this repo) | Client portal (`nestlancer-ui-client`) |
|---|---|---|
| Audience | The studio operator / admin | One client |
| Colour | **Teal** `#0c7963`, light sidebar | Blue `#365cff`, navy sidebar |
| Font | Inter | Outfit |
| Data | All clients, system, audit, money ops | The client's own work |
| IA | Operations / Content / System | Workspace / Your work / Stay in touch / Account |

Never mix the two: no client copy, client fixture records, client status vocabulary where it differs, or blue tokens in this console. Shared with the client repo only: shell geometry patterns, accessibility bar, theme module, hash router, API-envelope handling.

## Stack (mirrors the client repo)

React 18 · TypeScript 5 · Vite 6 · `lucide-react` icons · `recharts` charts · hash router · in-memory fixture store with a **data-adapter seam** for the real API · light/dark theme module.

## Commands

```sh
cd nestlancer-ui-admin
npm install
npm run dev          # http://localhost:5174 (hash routes)
npm run build        # typecheck + production build
npm run typecheck
npm run validate     # offline checks: manifest, tokens, docs links
```

## Layout

```
nestlancer-ui-admin/
  index.html               # entry (src script added in the build step)
  vite.config.ts          # host 0.0.0.0, port 5174, allowedHosts
  tsconfig.json
  design/
    tokens.css            # LOCKED teal token file (import as-is)
    tokens.json           # machine-readable tokens
    screen-manifest.json  # 25 families + routes + API basis + sidebar nav
    fixtures/             # admin fixture data (added in the build step)
    refs/                 # BUNDLED reference bundle — see design/refs/README.md
                          #   119 console screenshots (.webp + .png), 194 DOM snapshots,
                          #   18 Swagger specs (540 paths), design lab (25 families),
                          #   research report, demo seed payloads, client contrast set
  docs/
    ANALYSIS.md           # cross-repo analysis (also at workspace root)
    DESIGN-SYSTEM.md      # locked tokens, type, components, states
    API-MAP.md            # UI surface → endpoint → fields → states
    PAGE-SKELETONS.md     # per-family anatomy + triage story
    BUILD-BRIEF.md        # next-agent build task + acceptance criteria
    DECISIONS.md          # selections vs open questions
  scripts/
    validate-handoff.mjs  # offline validation
```

## Start here

1. `docs/ANALYSIS.md` — what the API, the client repos and the reference sites actually give us.
2. `docs/BUILD-BRIEF.md` — the copy-ready build task and acceptance criteria.
3. `design/screen-manifest.json` — the 25 target routes and their endpoints.
4. `docs/DESIGN-SYSTEM.md` — the locked teal system and component states.

## Guardrails

- Fixture-first: no live API, auth, uploads, charges or signatures. Mutations are local simulations labelled as such.
- Every CTA maps to a real `/api/v1/admin/*` endpoint (see `docs/API-MAP.md`) or is explicitly demo-only.
- Do not invent operators, clients, numbers or metrics. Use the admin seed (`ui-designing-admin-dashboard/backend-repo-seeds/payloads/demo`).
- Money is **INR**, stored in **paise**, formatted `en-IN` (₹1,48,000). Timezone Asia/Kolkata.
- Locked tokens: teal only, no blue, no second brand hue. Status never colour-alone.
- No external requests (fonts, CDN, chart libs). Offline render.
