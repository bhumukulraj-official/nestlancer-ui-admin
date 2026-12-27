# Nestlancer — Cross-Repo Analysis for the Operator / Admin Dashboard
Date: 2026-12-27 · Scope: `nestlancer-api-public`, `ui-designing-client-dashboard`, `ui-designing-admin-dashboard`, `nestlancer-ui`, `nestlancer-ui-client` + reference sites.

> Note on method: the 119 admin screenshots are `.webp` images and this agent has **no vision capability**, so they were analysed indirectly but rigorously through the companion artefacts that describe them exactly: `nestlancer-admin-pages-html/` (194 full-DOM snapshots), `audit-metadata.json` (headings, buttons, inputs, tables, tabs, CSS tokens, failed requests per page), the `admin-portal-lab/` redesigned HTML (full markup/CSS), `manifest.json`, `DECISIONS.md`, `REVIEW-NOTES.md`, `TODO.md`, and the `backend-api-swagger/*.openapi.json` specs. Everything below is traceable to those files. No image-only claim is made.

---

## 1. The five repositories at a glance

| Repo | Size | What it actually is | Role for us |
|---|---|---|---|
| `nestlancer-api-public` | 53 MB | Production NestJS monorepo: 1 API gateway + 1 WS gateway + 16 domain services + 10 workers. 1,204+ TS files, 560 documented HTTP operations. | **The data contract** for the admin dashboard. |
| `ui-designing-client-dashboard` | 120 MB | Historical **client** portal design lab: 20 screen families F03–F22, screenshots, HTML snapshots, prompts, `final-product/` preview. | Reference for **client** portal only. Must **not** be mixed into admin. |
| `ui-designing-admin-dashboard` | 228 MB | The **operator console** design lab: 119 screenshots, 194 DOM snapshots, audit metadata, research report, 17 Swagger specs, `admin-portal-lab/` (25 families × 5 variants), `final-product/` (25 screens). | **Primary visual/IA reference** for the new admin dashboard. |
| `nestlancer-ui` | 42 MB | Public marketing site + sign-in **design kit** (`design/`: Deep Teal Studio colour system, 110 blog fixtures, refs). | Brand tokens / marketing shell. Not an app. |
| `nestlancer-ui-client` | 18 MB | **Built** React 18 + TS + Vite client portal prototype, all 20 families F03–F22 in `src/`, fixture-driven, no live API. | **Stack + shell pattern** to mirror for admin. |

---

## 2. `nestlancer-api-public` — deep analysis

### 2.1 Architecture
```
Browser → Cloudflare/TLS → API Gateway (REST, guards, envelope) 
        → WS Gateway (Socket.IO, /ws)
        → 16 domain services → PostgreSQL / Redis
        → Outbox → RabbitMQ → 10 workers
```
- **Gateway** (`gateway/`): composes auth guards, forwards to services via `HttpProxyService`, exposes Swagger (`/docs`), standard success/error envelope `{ status, data|error, pagination?, metadata }`.
- **Services** (`services/`): `auth, users, requests, quotes, projects, progress, payments, messaging, notifications, media, portfolio, blog, contact, admin, webhooks, health`.
- **Workers** (`workers/`): `analytics, audit, cdn, document, email, export, media, notification, outbox-poller, webhook`.
- **Libs** (`libs/`): `common, config, auth-lib, database, cache, queue, outbox, audit, alerts, documents, pdf, email, storage, search, tracing, metrics, idempotency, circuit-breaker, turnstile, websocket`, etc.
- **Stack**: Node 20+, TS 5, NestJS 10, Prisma 7, PostgreSQL, Redis, RabbitMQ, pnpm + Turborepo, Docker Compose + K3s, Infisical secrets.
- **Roles**: two only — `ADMIN` (the studio/operator) and `USER` (the client). Admin guard protects the whole `/api/v1/admin/*` surface.

### 2.2 Admin surface — the authoritative route inventory
Base path `/api/v1/admin` (gateway `gateway/src/modules/admin/admin.controller.ts`, 2,213 lines, ~230 handlers). Grouped:

**Dashboard / analytics**
- `GET /dashboard/overview` · `/dashboard/revenue` · `/dashboard/users` · `/dashboard/projects` · `/dashboard/performance` · `/dashboard/activity` · `/dashboard/alerts`
- aliases: `/dashboard/analytics/users`, `/dashboard/analytics/projects`, `/analytics/users`, `/analytics/projects`
- `GET /reports` · `POST /reports` · `GET /reports/:id/download`

**Users & trust**
- `GET /users` · `/users/search` · `/users/:userId` · `PATCH /users/:userId` · `PATCH /users/:userId/role` · `PATCH /users/:userId/status`
- `POST /users/:userId/force-password-reset` · `POST /users/:userId/reset-password` · `GET /users/:userId/sessions` · `DELETE /users/sessions/:sessionId` · `POST /users/:userId/terminate-all-sessions`
- `GET /users/:userId/activity` · `DELETE /users/:userId` · `POST /users/:userId/restore` · `POST /users/bulk`
- `GET /users/logs` · `/users/security-stats` · `/users/logs/security-stats`
- Impersonation: `POST /users/:userId/impersonate` · `POST /impersonate/end` · `GET /impersonate/sessions` · `POST /users/impersonate/end/:sessionId`
- `GET /users/:userId/export`

**Audit**
- `GET /audit` · `/audit/logs` · `/audit/stats` · `/audit/user/:userId` · `/audit/resource/:type/:id` · `/audit/:id` · `POST /audit/export`
- `GET /logs` · `/logs/security-stats`

**System config & ops**
- `GET/PATCH /system/config` · `GET /system/features` · `PATCH /system/features/:flag`
- `GET /system/jobs` · `POST /system/jobs/:id/retry` · `DELETE /system/jobs/:id`
- `GET/POST /system/email-templates` · `POST /system/email-templates/preview` · `GET/PATCH /system/email-templates/:id` · `GET /system/email-templates/:id/preview` · `POST /system/email-templates/:id/test`
- `POST /system/cache/clear` · `POST /system/cache/clear/:key` · `GET /system/logs` · `GET /system/logs/download`
- `POST /system/announcements` · `POST /system/maintenance`

**Payments / money ops** (large)
- `GET /payments` · `/payments/stats` · `/payments/summary` · `/payments/milestones` · `/payments/milestones/:id` · `/payments/milestones/:id/payments`
- `POST /payments/milestones/:id/mark-complete` · `/request-payment` · `/release`
- `POST /payments/projects/:projectId/milestones` · `PATCH /payments/milestones/:id`
- `GET /payments/disputes` · `/payments/disputes/:id` · `PATCH /payments/disputes/:id` · `POST /payments/disputes/:id/resolve` · `/respond`
- `GET /payments/revenue/export` · `/payments/:id/receipt` · `/payments/:id/documents/versions` · `/payments/:id/invoice` · `/payments/reconciliation` · `/payments/revenue/report` · `/payments/methods/supported`
- `GET/POST /payments/accounts` · `PATCH/DELETE /payments/accounts/:id`
- `GET/POST /payments/company-legal` · `PATCH/DELETE /payments/company-legal/:id`
- `POST /payments/manual` · `POST /payments/:id/manual-payment` · `POST /payments/projects/:projectId/reconcile-state` · `POST /payments/reconcile` · `PATCH /payments/settings`
- `GET /payments/:id` · `/payments/:id/transactions` · `/payments/:id/timeline`
- `POST /payments/:id/refund` · `/cancel` · `/verify` · `/approve-transfer` · `/reject-transfer`

**Messages / notifications / moderation**
- `POST /messages/projects/:projectId/system` · `GET /messages` · `/messages/stats` · `/messages/analytics` · `/messages/conversations` · `/messages/project/:projectId` · `/messages/flagged` · `/messages/moderation-history`
- `POST /messages/flagged/:id/dismiss` · `DELETE /messages/flagged/:id` · `POST /messages/flagged/:id/escalate` · `/restore` · `DELETE /messages/:id` · `POST /messages/:id/flag`
- `GET /notifications` · `/notifications/stats` · `/notifications/delivery-report` · `POST /notifications/send` · `/broadcast` · `/segment` · `DELETE /notifications/user/:userId` · `POST /notifications/:id/resend`
- templates: `GET/POST /templates`, `/notifications/templates`, `PATCH/DELETE /templates/:id`, `/notifications/templates/:id`, `/notification-templates/:id`

**Content / portfolio / media**
- Blog: `GET /blog/analytics` · `/blog/analytics/engagement` · `/blog/analytics/top-posts` · `/blog/analytics/:id` · `GET/POST /posts` · `POST /posts/export` · `/posts/import` · `GET/PATCH/DELETE /posts/:id` · `POST /posts/:id/publish|feature|unfeature|unpublish|pin|schedule|unpin|duplicate|archive` · `PATCH /posts/settings` · revisions · comments (`/comments`, `/comments/pending`, `/comments/reported`, approve/reject/spam/pin/reply)
- Taxonomy: `/blog/categories`, `/blog/tags`, `/blog/authors` (+ CRUD + merge)
- Portfolio: `GET/POST /portfolio` · `/portfolio/reorder` · `/portfolio/bulk-update` · `/portfolio/analytics` · `/portfolio/analytics/:itemId` · `/portfolio/categories` CRUD · `/portfolio/:id` GET/PATCH/DELETE · publish/unpublish/archive/duplicate/toggle-featured · media upload/thumbnail/featured-video/reorder · `/portfolio/:id/privacy`
- Projects: `GET /projects` · `/projects/stats` · `/projects/:id` GET/PATCH · `/projects/:id/status` · `/status-history` · archive/extend/duplicate/unarchive/export · `/projects/:id/team` · `/projects/:id/analytics` · `/projects/:id/deliverables` · `/projects/:projectId/milestones` · `/milestones/:milestoneId` · `/deliverables/:deliverableId` · `/projects/from-template` · portfolio-link helpers
- Progress: `GET/POST /progress/projects/:projectId` · `/timeline` · `PATCH /progress/projects/:projectId/status` · `POST .../complete` · `/analytics` · `PATCH/DELETE /progress/:entryId`

**Requests / quotes / service catalogue**
- Requests: `GET /requests` · `/requests/stats` · `/requests/capacity` · `/requests/capacity/dashboard` · `PATCH /requests/settings/capacity` · `/requests/:id` · `PATCH /requests/:id/status` · `POST /requests/:id/quotes` · `/quotes/prefill` · `/notes` GET/POST · `PATCH /requests/:id` · `POST /requests/:id/assign` · `DELETE /requests/:id`
- Quotes: `GET /quotes` · `/quotes/stats` · `POST /quotes` · `POST /quotes/:id/send` · `GET/PATCH/DELETE /quotes/:id` · `duplicate` · `revise` · `/history` · `/documents/versions` · `/pdf` · `/contract` · `/resend` · `/extend` · `/quotes/line-item-library` CRUD · `/quotes/payment-schedule-presets`
- Service packages: `GET/POST /service-packages` · `PATCH /service-packages/:id`
- Time entries: `GET/POST /time-entries`

**Webhooks / contact / documents**
- Webhooks: `GET /webhooks/health` · `/webhooks/events` · `/webhooks` · `POST /webhooks` · `GET/PATCH/DELETE /webhooks/:id` · `POST /webhooks/:id/test` · `GET /webhooks/:id/deliveries` · `POST /webhooks/:id/enable` · `/disable`
- Contact: `GET /contact` · `/contact/:id` · `PATCH /contact/:id/status` · `POST /contact/:id/respond` · `/spam` · `DELETE /contact/:id`
- Documents: `GET /documents/verify/:documentNumber` (public, HMAC token) · `GET /documents/users/:userId` · `GET /documents/:documentId/download`
- `GET /health`

### 2.3 Dashboard payload shape (from `services/admin/src/services/dashboard.service.ts`)
`GET /admin/dashboard/overview?period=TODAY|WEEK|MONTH|QUARTER|YEAR` returns:
```
period {start,end,days}
summary { totalUsers, newUsers, activeProjects, completedProjects,
          pendingRequests, openQuotes, revenueThisMonth, currency:'INR' }
trends  { users, revenue, projects, requests } each {current, previous, change, trend}
recentActivity[] { id, type, title, description, user{id,name}, timestamp }
alerts[] { id, type, title, message, action{text,url}, timestamp }
charts { revenueByMonth[], usersByDay[], projectsByStatus{...} }
quickStats { avgProjectValue, avgProjectDuration, clientSatisfaction, repeatClientRate }
systemHealth: 'healthy'|'degraded'|'unhealthy'
```
- `currency` is always `INR`. Money is stored in **paise** in the DB, request budget in **rupees**. Format with `en-IN` (e.g. ₹1,48,000). Timezone Asia/Kolkata.
- `systemHealth` and `alerts` are the hooks for the **degraded banner (A11)** — critical because `/api/v1/admin/projects*` is reported down in production.

### 2.4 Domain statuses the UI must label correctly
| Entity | States |
|---|---|
| Request | Draft → Submitted → Under review → Quoted → Accepted → Converted; side exits: Changes requested, Rejected, Cancelled, Quote expired |
| Quote | Sent → Viewed → Accepted; Declined, Changes requested → Revised → Sent, Expired |
| Project | Pending payment → In progress → Review → Completed → Archived; On hold, Revision requested, Payment overdue, Suspended, Disputed, Cancelled |
| Milestone | Pending → In progress → Completed (**means “waiting for client approval”**) → Approved; Revision requested, Cancelled |
| Payment | Created → Pending → Processing → Completed; Pending verification (bank transfer), Failed, Refunded, Disputed, Cancelled |
| File/Media | Pending → Processing → Ready; Failed, Quarantined |

Gotchas the UI must respect: a `REVISED` quote cannot be accepted until re-sent; the deposit opens first, later payments open only after milestone approval and are due 3 days later; Razorpay cap ₹1–₹10,00,000; bank transfer needs reference + 1–5 proofs and then waits for operator verification; late payment → overdue day 3, 5% fee day 7, suspended day 14.

### 2.5 Admin docs already in the repo
`docs/api/services/admin.md` (dashboard/system/audit/impersonation + example payloads + error codes `ADMIN_001…015`), `docs/api/endpoints-reference.md`, `docs/api/openapi-merged.json`, `docs/architecture/*`. The gateway's live `GET /docs-all-json` supersedes committed mirrors.

---

## 3. `ui-designing-client-dashboard` — what it is (and is not)
- Historical **client** portal lab. `Nestlancer-clients-screenshots/` (client shots), `nestlancer-client-pages-html/` (client DOM), `client-portal-lab/` with families **F01–F23** (auth, dashboard, search, requests, projects, quotes, messages, billing, checkout, invoices, notifications, profile, settings, explore), `client-portal-prompt.md`, `final-product/` (21 standalone HTML screens).
- This is the **blue, client-facing** surface. The new admin dashboard must not reuse its data, IA, or colour.

## 4. `nestlancer-ui` — brand kit
- `design/COLOR-SYSTEM.md` = **Deep Teal Studio** (`brand-primary #0B7169`, ink navy `#10283F`, soft white `#F7F9FB`, mist `#D8E3EA`; semantic success/warning/error/neutral pairs).
- `design/PROMPT.md` = build the public marketing site + sign-in; the "project file / stage line" idea; teal = action, green = approved/paid.
- Fixtures: 110 blog posts + images, payment plans. `refs/` = reference screenshots. `nestlancer-design-kit.zip` = the archive.
- **Relevance**: supplies the brand teal and the "one studio, not a marketplace" voice. It is not an app.

## 5. `nestlancer-ui-client` — the built client portal (stack to mirror)
- **Stack**: React 18.3 + TypeScript 5.7 + Vite 6, `lucide-react` icons, hash router, no backend (fixture store), `npm run dev|build|typecheck|validate`.
- `src/` (16 files): `main.tsx`, `App.tsx`, `router.ts` (tiny hash router + `match()`), `store.tsx` (in-memory fixture store + reset), `theme.ts` (light/dark, localStorage + OS), `data.ts` (fixture + helpers), `styles.css` (451-line design system), `components/ui.tsx` (Badge, Notice, Empty, PageHeader, Modal with focus trap, Shell, SearchDialog, FilePreview), `pages/{workspace,requests,projects,quotes,comms,money,account}.tsx`.
- **Shell**: 246px dark navy sidebar (Workspace / Your work / Stay in touch / Account groups), 73px sticky topbar (breadcrumb, demo pill, ⌘K search, theme, bell, avatar), content max-width 1580px, footer. Mobile: off-canvas drawer + scrim.
- **Client design tokens** (`styles.css`): `--canvas #f6f8fc`, `--action #365cff` (blue), `--nav #142139`, radius 17/22/9, Outfit font, status pairs info/ok/warn/bad/neu/violet/mint.
- **Routes**: `/dashboard`, `/index`, `/search`, `/requests`, `/requests/new`, `/requests/:id`, `/projects`, `/projects/:id`, `/quotes`, `/quotes/:id`, `/messages`, `/messages/thread/:id`, `/notifications`, `/payments`, `/payments/methods`, `/payments/:id/checkout`, `/payments/:id/status`, `/invoices`, `/profile`, `/settings`, `/settings/files`.
- **Patterns worth copying for admin**: envelope-aware data layer, hash deep-links, ⌘K palette, focus-managed Modal, theme module, reset-demo, honest empty/loading/error states, `prefers-reduced-motion`, a11y (skip link, one h1, aria).

## 6. `ui-designing-admin-dashboard` — the operator console (primary reference)

### 6.1 What's inside
- `Nestlancer-admin-screenshots/admin/` — **119** full-page `.webp` screenshots (dashboard, pipelines, user/project hubs, contact, notifications + ops, requests, quotes + builder, projects + delivery, payments + disputes + accounts + legal, users + safety dialogs, messages, moderation, analytics, blog + editor, portfolio, media, system config, webhooks, audit, plus dialogs/states).
- `nestlancer-admin-pages-html/` — **194** full-DOM snapshots + `audit-metadata.json` (1.26 MB) + `capture-log.jsonl`. 83/119 screenshots reproduced live.
- `backend-api-swagger/` — 18 OpenAPI specs, **540 paths** (admin 56, blog 69, payments 62, media 50, users 40, projects 38, messaging 47, notifications 29, quotes 27, requests 25, progress 22, gateway 22, portfolio 30, auth 13, webhooks 6, contact 7, health 17).
- `admin-portal-lab/` — the redesign lab: **25 families × 5 variants**, `manifest.json`, `DECISIONS.md`, `index.html` gallery, `tooling/` (incl. shared shell sources).
- `final-product/` — the client-review build: **25 screens** + `index.html` + `screenshots/` (27 pages), reconciled to seed data.
- `reports/` — the UI research report (`.md` + `.xlsx`, 10 sheets).
- `admin-portal-prompts/` — per-family briefs F01–F25; `admin-portal-prompt.md` — the 562-line master prompt.
- `backend-repo-seeds/` — the original demo payloads (15 clients, 15 projects, 16 quotes, 23 requests, 8 portfolio, 110 blogs, 10 email + 52 notification templates, 12 feature flags, 10 config keys, 1 payment account, 1 legal entity).

### 6.2 The live console (from DOM + tokens)
- **Shell**: 228px light sidebar (`--ge-sidebar-bg #f3f4f7`), sections **Operations / Content / System**, 18 items: Dashboard, Pipelines, Inquiries, Notifications, Requests, Quotes, Projects, Payments, Users, Messages, Moderation, Analytics, Blog, Portfolio, Media Library, System Config, Webhooks, Audit Logs. 52px header. Brand mark + "Operator Console" tag.
- **Live tokens** (from `audit-metadata.json`): `--primary hsl(168 82% 26%)` ≈ `#0c7963`, `--background hsl(220 33% 97%)`, `--sidebar #f3f4f7`, sidebar active `hsl(168 82% 26% / .1)`, sidebar section `#6a7381`, status tints success/warning/error/info/purple/neutral, radius 4/6/8/20, glass, scrollbar tokens.
- **Page IA observed** (194 snapshots): Dashboard = Needs attention + Revenue trajectory + Project mix + Recent requests/payments + Request volume + Moderation queues, with 7d/30d/90d/1y tabs. Pipelines = Stage pipeline / User hub / Project hub. Payments = By project / All transactions / Awaiting verification / Disputes / Reconciliation. Notifications = My notifications / Send / Broadcast / Segment / Delivery report / Platform log. Blog = Posts / Comments / Pending / Reported / Analytics / Taxonomy + Write/Split/Preview editor. Media = Storage / Quarantine / Analytics + type/source filters. System = Health / Config / Features / Jobs / Templates / Operations. Users detail = Access management / Administrative actions / Active sessions / Activity log / Operator notes + safety dialogs. User detail also has pipeline tabs (requests/quotes/projects/payments/messages/trust).
- **Console errors captured**: mostly CSP inline-style noise and `/projects` outage failures; `/content/new` and `/messages/new/group` and `/payments/transactions` are 404s in the capture.

### 6.3 The locked design system (master prompt §5)
- **ONE teal ramp**: `--brand-50…800`, `--primary #0c7963`, hover `#0a5f4e`, active `#084c3f`, tint `#e6f4ef`.
- **Neutrals**: `--background #f4f6f9`, `--card #fff`, `--muted #eef2f6`, `--border #dfe6ee`, `--foreground #1a2433`, `--muted-foreground #54657a`.
- **Sidebar**: `--sidebar-bg #f3f4f7`, active `rgba(12,121,99,.10)`, section `#6a7381`.
- **Status**: success/warning/error/info/purple/neutral, each bg tint + **darkened AA text** + border. Never colour alone.
- **Type**: Inter (system stack, no webfont), H1 32–40px, H2 20–24, card 15–17, body 13–15, meta 12, micro 11. **Mono for IDs/references/timestamps**.
- **Shape**: radius 4/6/8/20, soft shadows, spring ease, transform/opacity motion only.
- **Dark mode**: full token set (`#0b1220` canvas, `#101a2c` card, `#14a07c` primary).
- **Hard bans**: second brand hue (especially blue), purple/neon decoration, CDN/framework, raw `bg-white`/gray classes, gradient soup, glass over dense tables.
- **25 families**: F01 auth, F02 dashboard/shell, F03 ⌘K palette, F04 pipelines, F05 user+project hubs, F06 contact, F07 notifications, F08 requests, F09 quotes, F10 quote builder, F11 projects (degraded-first), F12 project delivery, F13 payments, F14 settlement+legal, F15 users, F16 user safety, F17 messages, F18 thread, F19 moderation, F20 analytics, F21 blog, F22 portfolio, F23 media, F24 system config, F25 integrations+audit.
- **Required ADDs**: A1 bulk bar, A2 keyboard triage, A3 saved views, A4 SLA/age badges, A5 next-item loop (P1); A6 payment detail, A7 exports, A8 Ask-AI, A9 operator digest, A10 density toggle, A11 degraded banner (P2); A12 webhook log+replay, A13 ops-health grid, A14 PWA, A15 per-operator permissions (P3).

## 7. Reference sites (analysed)
- **shadcn.io/template/satnaing-shadcn-admin** — Vite + React + TS + shadcn/ui (Tailwind + Radix) + TanStack Router, Lucide/Tabler icons. 10+ pages, light/dark, built-in sidebar, global ⌘K command, RTL, accessible. Dashboard = 4 KPI cards + overview chart + recent sales; app settings; error pages. **Take**: sidebar shell, KPI+chart+table dashboard grammar, command palette, settings layout.
- **shadcnstore `shadcn-dashboard-landing-template` (Chronicle)** — Next.js App Router + React 19 + Tailwind v4 + shadcn/ui (Base UI) + TanStack Query/Table + Recharts + zustand + nuqs. 31 pages. Signature = Users list with **saved views, faceted filters kept in the URL, column menu, inline role editing, bulk actions with undo, CSV export, record sheet**. Theme customizer (preset/radius/font/scale/sidebar style/layout/direction). Data adapter pattern (swap memory → API). ⌘K + `G`+letter + `?` shortcuts. **Take**: faceted table model, saved views, URL state, bulk-with-undo, data-adapter seam, keyboard shortcuts.
- **shadcnblocks Admin Kit** (blog) — 139-page Next.js 16 admin, five apps (ecommerce, project mgmt, payments, todo, developer console) + users/settings/auth/errors. Faker+Zod typed mock store, TanStack Table, Recharts, dnd kit, official shadcn CSS variables, light/dark, DESIGN.md per theme. **Take**: multi-app sidebar grouping, table/chart binding, mock→API swap discipline.
- **tailwindcss.com** — Tailwind v4: `@theme` CSS-variable config, P3 colours, `dark:`, container queries, cascade layers, `@layer`. **Take**: token-first CSS variables, v4 theme config, dark variant.
- **tailui.in** — copy-paste Tailwind v4 HTML components: accordion, announcements, badges (10), breadcrumbs, buttons (10), cards (19), checkboxes, detail lists, dividers, empty states, file uploaders, filters, menus, modals, pagination, progress bars, radio groups, range, selects, settings, steps, tables (13), textareas, toggles. **Take**: ready component variants for tables/forms/empty states/modals/pagination.

**Synthesis for the admin UI**: use a shadcn-style token system + sidebar shell + command palette + faceted data tables with saved views/bulk/undo, Tailwind v4 utility styling, Lucide icons, Recharts-style charts, and the locked Nestlancer teal tokens — while keeping the console's own IA (Pipelines, money-ops, triage queues) and the API's real endpoints.

## 8. Client vs Operator — the line we must not cross
| Dimension | Client portal (`nestlancer-ui-client`) | Operator console (new `nestlancer-ui-admin`) |
|---|---|---|
| Colour | Refined **blue** `#365cff`, navy sidebar | **Teal** `#0c7963`, light sidebar `#f3f4f7` |
| Font | Outfit | Inter |
| Data | 1 client's own requests/projects/quotes/payments | All clients, all records, system config, audit |
| IA | Workspace / Your work / Stay in touch / Account | Operations / Content / System |
| Money | "my payments", checkout, invoices | Revenue ops, settlements, disputes, reconciliation, legal |
| Tone | Client journey, reassuring | Dense, triage-speed, evidence-first, audit-aware |
| Stack | React+Vite (keep) | React+Vite (keep) |

Do **not** reuse client copy, client fixture records, client status vocabulary where it differs, or blue tokens in the admin. Shared: shell geometry patterns, accessibility bar, theme module, hash router, envelope handling.

## 9. Proposed shape of `nestlancer-ui-admin`
- **Stack**: React 18 + TypeScript + Vite + `lucide-react`, hash router, light/dark theme module, in-memory fixture store (admin seed) with a data-adapter seam for the real API.
- **Design**: locked teal token file (from the master prompt), Inter, mono for IDs, status pairs, 228px sidebar with Operations/Content/System, 52px header with ⌘K + alerts + operator menu, full-available-width content, mobile drawer.
- **Pages**: the 25 families F01–F25 (auth, dashboard/shell, ⌘K, pipelines, hubs, contact, notifications, requests, quotes + builder, projects + delivery, payments + settlement, users + safety, messages + thread, moderation, analytics, blog, portfolio, media, system config, webhooks + audit).
- **Data**: map every page to the §2.2 endpoints; ship empty/loading/error/degraded states; no invented features.
- **Quality bar**: WCAG 2.2 AA, keyboard triage (bulk + next-item), 360–2560px, both themes, reduced motion, no dead links.

## 10. Open questions before building
1. **Vision**: I could not open the `.webp` screenshots directly. If exact pixel-level fidelity matters, a human should eyeball `Nestlancer-admin-screenshots/admin/` against whatever we build; I will rely on the DOM snapshots + lab HTML + tokens.
2. **`skip src dir`**: please confirm what this means (see the question below).
3. **Data source**: fixture-only prototype (like `nestlancer-ui-client`) or wired to a running gateway? Recommended: fixture-first with an adapter seam.
4. **Scope**: all 25 families, or a prioritized subset (suggested: F02 shell + F08 requests + F10 quote builder + F13 payments + F16 user safety first)?
