# CLAUDE.md — nestlancer-ui-admin

Operator / admin console for Nestlancer. Fixture-driven React prototype, all 25 families F01–F25. **This is the operator surface — not the client portal.**

## First read
1. `docs/ANALYSIS.md` — what the API, the client repos and the reference sites give us.
2. `docs/BUILD-BRIEF.md` — the build task and acceptance criteria.
3. `design/tokens.css` + `docs/DESIGN-SYSTEM.md` — locked teal system.
4. `design/screen-manifest.json` — 25 routes + endpoints.
5. `docs/API-MAP.md` — UI → endpoint → fields → states.

## Hard rules
- Teal only (`#0c7963`); no blue/second brand hue. Client portal is blue — keep them apart.
- Fixture-first. No live API/auth/uploads/charges/signatures. Label local simulations; provide `Reset demo data`.
- No external requests (fonts/CDN/chart libs). Icons `lucide-react`, charts `recharts`/SVG.
- No invented operators, clients, numbers or metrics — use the admin seed.
- Money INR, stored paise, displayed `en-IN`; TZ Asia/Kolkata.
- Every CTA → a real `/api/v1/admin/*` endpoint or demo-only.
- Hand-author pages; no generator scripts.
- Do not commit/push/branch.

## Conventions (mirror nestlancer-ui-client)
- Hash router (`src/router.ts`), theme module (`src/theme.ts`), fixture store (`src/store.tsx`), `src/components/ui.tsx` primitives, `src/pages/*`.
- One `h1` per page; skip link; focus-managed modals; `prefers-reduced-motion`; empty/loading/error/degraded states everywhere.

## Checks
```sh
npm run validate     # offline scaffold/manifest/token checks
npm run typecheck
npm run build
```
