# design/refs — bundled reference bundle

Everything an agent needs to build the operator console **from this directory alone**: screenshots, DOM snapshots, Swagger specs, the design lab, seed data, the research report and the brand kit.

## Bundled references — relative to this README

**Everything needed is inside this directory tree.** These paths are relative to `design/refs/README.md` and always travel with the `nestlancer-ui-admin` repo — no other repo has to be present.

| Bundle path (relative) | Contains | Upstream source (provenance only) |
|---|---|---|
| `admin-screenshots/webp/` | 119 original console screenshots | `ui-designing-admin-dashboard/Nestlancer-admin-screenshots/admin/` |
| `admin-screenshots/png/` | the same 119 as PNG @1200px | (generated from the `.webp`) |
| `admin-final-product/` | 27 review screens (HTML + PNG + notes) | `ui-designing-admin-dashboard/final-product/` |
| `admin-dom-snapshots/` | 194 DOM `.html` + `audit-metadata.json` + audit summary | `ui-designing-admin-dashboard/nestlancer-admin-pages-html/` |
| `admin-swagger/` | 18 OpenAPI specs (540 paths) + `docs.html` | `ui-designing-admin-dashboard/backend-api-swagger/` |
| `admin-lab/` | master prompt, manifest, DECISIONS, gallery, F01–F25 prompts, 25 families × 5 variants, shell sources | `ui-designing-admin-dashboard/admin-portal-lab/`, `admin-portal-prompts/`, `admin-portal-prompt.md` |
| `admin-reports/` | UI research report (`.md` + `.xlsx`) | `ui-designing-admin-dashboard/reports/` |
| `admin-seed/payloads/` | demo data (clients, projects, quotes, requests, blogs, templates, flags, config) | `ui-designing-admin-dashboard/backend-repo-seeds/payloads/` |
| `client/` | client-portal screenshots + review screens (contrast only) | `ui-designing-client-dashboard/Nestlancer-clients-screenshots/`, `final-product/` |
| `brand/` | Deep Teal Studio colours, marketing/sign-in prompt, brand refs | `nestlancer-ui/design/` |

Also inside this repo (one level up):
| Path | Contains |
|---|---|
| `docs/API-MAP.md` | admin API contract summarised from `nestlancer-api-public/gateway/src/modules/admin/admin.controller.ts` + `services/admin/src/**` |
| `docs/ANALYSIS.md` §5 | client stack/shell pattern summarised from `nestlancer-ui-client/src/**` |
| `../tokens.css`, `../tokens.json` | locked teal tokens derived from `admin-lab/master-prompt.md` §5 + live console tokens |

## Upstream repositories (provenance only — not required)

This bundle was assembled from the repos below. **You do not need them to build the console** — the material is already bundled above. Clone one only if you want the full original source.

| Repo | GitHub |
|---|---|
| `nestlancer-api-public` | https://github.com/nestlancer/nestlancer-api-public.git |
| `ui-designing-admin-dashboard` | https://github.com/nestlancer/ui-designing-admin-dashboard.git |
| `ui-designing-client-dashboard` | https://github.com/nestlancer/ui-designing-client-dashboard.git |
| `nestlancer-ui` | https://github.com/bhumukulraj-official/nestlancer-ui.git |
| `nestlancer-ui-client` | https://github.com/bhumukulraj-official/nestlancer-ui-client.git |

> Do not depend on absolute machine paths (e.g. `/home/user/...`) — they only exist on the build machine. Use the relative bundle paths above.

## Contents

| Path | What | Size |
|---|---|---|
| `admin-screenshots/webp/` | **119** original operator-console screenshots (full-res `.webp`) | 8.9 MB |
| `admin-screenshots/png/` | The same 119 screenshots as **PNG @1200px** (vision-friendly) | ~34 MB |
| `admin-final-product/` | 27 redesigned review screens (`.html`) + 27 full-page `.png` + README/REVIEW-NOTES/TODO | 9.4 MB |
| `admin-dom-snapshots/` | **194** full-DOM `.html` snapshots + `audit-metadata.json` (headings/buttons/inputs/tables/tabs/CSS tokens per page) + `ADMIN-PAGE-AUDIT-SUMMARY.txt` | 86 MB |
| `admin-swagger/` | 18 OpenAPI specs (**540 paths**) + `docs.html` | 1.5 MB |
| `admin-lab/` | The design lab: `master-prompt.md` (562-line locked brief), `manifest.json`, `DECISIONS.md`, `gallery.html`, `prompts/` (F01–F25), `families/` (25 families × 5 hand-authored variants), `tooling/shell-sources/` (shell CSS/JS) | 16 MB |
| `admin-reports/` | UI research report (`.md` + `.xlsx`, 10 sheets) | 69 KB |
| `admin-seed/` | Demo payloads (15 clients, 15 projects, 16 quotes, 23 requests, 8 portfolio, 110 blogs, templates, flags, config) | 20 MB |
| `client/` | **Client** portal screenshots (45) + 21 review screens — the *other* surface, for contrast only | 3.9 MB |
| `brand/` | Deep Teal Studio colour system, marketing/sign-in prompt, brand reference JPGs, backend analysis | 611 KB |

## How to use
1. **Visual baseline** — `admin-screenshots/png/` (start with `015-dashboard`, `044-pipeline`, `064-users`, `035-payments`, `059-system`, `003-analytics`).
2. **Exact structure** — `admin-dom-snapshots/` (the `.html` files are the real rendered DOM; `audit-metadata.json` indexes every page).
3. **API truth** — `admin-swagger/` and the gateway route list.
4. **Design system** — `admin-lab/master-prompt.md` §5 (locked teal tokens) → already distilled into `../tokens.css`.
5. **Fixture data** — `admin-seed/payloads/demo/`.
6. **Client contrast** — `client/` (do not copy its blue tokens, copy, or client data into the console).

## Note
Screenshots and DOM snapshots are a **historical snapshot** (captured 30 Oct 2026). Figures are illustrative; the seed payloads are the reconciliation source. No form, confirmation, payment or account action was submitted during capture. Do not share client/admin data publicly.
