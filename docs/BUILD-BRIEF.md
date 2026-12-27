# Build brief — build the operator console

Copy-ready task for the next agent. The project is scaffolded; `src/` is added here. Fixture-first, all 25 families F01–F25, teal operator design system, no live API.

## 0. Guardrails (non-negotiable)
- Work in `nestlancer-ui-admin/`. Do **not** touch the other repos.
- Do not commit/push/branch.
- No live API/auth/uploads/charges/signatures in this prototype. Mutations are labelled local simulations; a `Reset demo data` control restores the fixture.
- No external requests: no webfont, no CDN, no chart library fetched at runtime. Icons = `lucide-react`; charts = `recharts` (bundled) or hand-rolled SVG.
- No blue / second brand hue. Teal only. No invented operators, clients, numbers or metrics.
- Every CTA → a real endpoint in `docs/API-MAP.md` or explicitly demo-only.
- Money INR, paise storage, `en-IN` display; TZ Asia/Kolkata.
- Hand-author pages; no page-generator script.

## 1. Sequence
1. **Foundation** — `src/main.tsx`, `theme.ts`, `router.ts` (hash), `store.tsx` (fixture store + reset), `api/` (data-adapter seam), `styles.css` (import `design/tokens.css` + console primitives), `components/ui.tsx` (Badge, Notice, Empty, PageHeader, Modal, Shell, SearchDialog, Table, Tabs, Stepper, Charts).
2. **Fixture** — `design/fixtures/admin-demo.json` from the admin seed (`ui-designing-admin-dashboard/backend-repo-seeds/payloads/demo`): 16 accounts (15 clients + 1 admin), 15 projects, 16 quotes, 23 requests, 8 portfolio items, 110 blogs, 10 email + 52 notification templates, 12 feature flags, 10 config keys, payments summing to ₹7,08,160 collected / ₹2,66,640 outstanding. Add `admin-demo.schema.json`.
3. **F02 shell** — sidebar + header + breadcrumb + ⌘K + theme + alerts + operator menu; collapse/expand + mobile drawer; dark mode; full-width content. Build F01 (sign-in) as the standalone door.
4. **Money spine** — F08 requests → F10 quote builder → F13 payments → F14 settlement. Then F16 user safety, F15 users.
5. **Operations** — F04/F05 pipelines + hubs, F06 contact, F07 notifications, F17/F18 messages, F19 moderation.
6. **Content & system** — F11/F12 projects (degraded-first), F20 analytics, F21 blog, F22 portfolio, F23 media, F24 system, F25 integrations + audit.
7. **Quality pass** — a11y, keyboard triage, empty/loading/error/degraded, 360–2560, both themes, reduced motion, no dead links.

## 2. Component API (mirror the client repo)
- `router.ts`: `parseHash()`, `useRoute()`, `href()`, `navigate()`, `match()` — hash deep-links.
- `theme.ts`: `currentTheme/initialTheme/applyTheme/toggleTheme` + `THEME_EVENT`; `index.html` pre-paint boot.
- `store.tsx`: fixture in-memory store + `reset()`; selectors; local mutation simulations.
- `api/`: `apiClient` with `transport` seam — `fixtureTransport` now, `httpTransport` later (envelope-aware, `/api/v1/admin` base, no double-prefix).
- `components/ui.tsx`: focus-managed `Modal` (Esc, trap, restore), `Shell`, `SearchDialog` (⌘K), `Badge/StatusBadge`, `Notice`, `Empty`, `PageHeader`, table/tabs/stepper/charts primitives.
- `styles.css`: console design system on top of `design/tokens.css`. Do not copy the client portal's blue tokens.

## 3. Acceptance criteria
- [ ] All 25 families route and render at 1440px and 390px, exactly one `h1` each, no console/page errors, no document-level horizontal overflow.
- [ ] Both themes; theme persists; no flash.
- [ ] ⌘K palette opens/closes, keyboard navigable, jumps to screens and records.
- [ ] Queues: bulk select + bulk action, keyboard triage, next-item loop, saved views, SLA/age badges, empty/no-results states.
- [ ] Tables: search + filter + sort + pagination + totals + row actions; one table; card fallback on mobile.
- [ ] Safety dialogs require a reason; never auto-confirm; audit copy shown.
- [ ] A11 degraded banner on F11/F12 and anywhere `systemHealth != healthy`.
- [ ] Money displays `en-IN`, paise→rupee conversion correct, no NaN/₹0 for unknown.
- [ ] A11y: skip link, landmarks, focus-visible, labelled controls, status not colour-alone, 44px targets.
- [ ] `npm run typecheck` and `npm run build` pass; `npm run validate` passes.
- [ ] Every CTA resolves to `docs/API-MAP.md` or is demo-labelled.

## 4. Definition of done
Open the app, feel one clear operator tool: an operator can clear a queue without fear (bulk + keyboard + confirmations + audit), every state is reachable, dark and 375px hold up, and nothing claims a server action it did not perform.
