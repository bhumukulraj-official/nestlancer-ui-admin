# Page skeletons — 25 console families

Anatomy, operator goal, states and triage story per family. Fixture-first. Full baseline evidence lives in `ui-designing-admin-dashboard/Nestlancer-admin-screenshots/admin/` (119 shots), `nestlancer-admin-pages-html/` (194 DOM + `audit-metadata.json`) and `admin-portal-lab/`.

**F01 · Operator sign-in** — `/login`. Standalone (no sidebar). Email + password on one panel, single submit "Enter console"; Show/Hide + Caps Lock hint; Forgot password; consent line; `role=alert` error with focus; 2FA challenge panel; dismissible session notices; © 2026 + Terms/Privacy + host mono + Secured·HTTPS. Dark + 375px.

**F02 · Dashboard / command center** — `/dashboard`. **Owns the shell.** Needs-attention strip (drill-down cells, age badges) · hero KPIs (Total users, Active projects, Revenue month, Pending requests) · Revenue trajectory + Project mix · Recent requests + Recent payments · Request volume over time · Moderation queues. 7d/30d/90d/1y tabs. Degraded banner (A11) when `systemHealth != healthy`.

**F03 · Global search / ⌘K** — overlay. Grouped results (screens, requests, quotes, payments, users, conversations), recent history, ↑↓↵ esc, jump-to-queue/user. Operator-complete actions.

**F04 · Pipelines / stage hub** — `/pipeline`. Tabs Stage pipeline / User hub / Project hub. Worklist + guide; ownership; dependency context; evidence then handoff. Keyboard triage.

**F05 · User & project hubs** — `/pipeline/users`, `/pipeline/projects`. Select record → context: what/why/next actor/related work/next step. Search, filter, sort, no-match + recovery.

**F06 · Inquiries triage** — `/contact`. Filters all/new/read/responded/spam/archived. Rows open reply (not a dead row). Bulk bar, SLA/age badges, next-item loop.

**F07 · Notifications center** — `/notifications`. Tabs My notifications / Send / Broadcast / Segment / Delivery report / Platform log. Personal vs platform split; filters (All/Unread/Quotes/Payments/Messages/Projects/Requests/Account).

**F08 · Requests triage** — `/requests`. Capacity card; bulk bar; keyboard triage; saved views; SLA/age badges; next-item loop; status filters; detail + edit. Where money starts — build early.

**F09 · Quotes list** — `/quotes`. Dense table: id (mono), client, amount, status, expiry, revised badge. Filter expiring; sort; pagination; totals.

**F10 · Quote builder** — `/quotes/:id`. Stepper Scope / Pricing / Terms; line-item library; payment schedule variants; duplicate-phase honesty; duplicate/revise/resend/extend. Guardrails from report §4.2.

**F11 · Projects list (outage family)** — `/projects`. **Degraded-first**: loading skeleton / settled / failure-reasons. Ship A11 banner in all states. Never show zero for an unknown source.

**F12 · Project delivery** — `/projects/:id`. Rebuilt from 14 screenshots + projects/progress specs. Milestones + files, daily progress, deliverable preview, add milestone, upload deliverable, update status, change operator, archive confirmation, use-as-template, analytics. Degraded states.

**F13 · Payments / money ops** — `/payments`. Tabs By project / All transactions / Awaiting verification / Disputes / Reconciliation. Installment bars; refund row; dispute resolve; awaiting-verification queue. Payment detail (A6).

**F14 · Settlement & legal** — `/payments/accounts`, `/payments/company-legal`. Account form + list; legal profile form + list. Settlement transparency.

**F15 · Users directory** — `/users`. Search + filters + pagination + totals + row actions; one table; card fallback; security stats.

**F16 · User details & safety** — `/users/:id`. Access management · Administrative actions · Active sessions · Activity log · Operator notes; pipeline tabs (requests/quotes/projects/payments/messages/trust). Reason-required safety dialogs: edit profile, set password, impersonate (reason + safeguard copy), deactivate (safeguard), revoke session. Never auto-confirm.

**F17 · Messages home** — `/messages`. Recent conversations + inbox + new direct. (Captured group-new is a 404.)

**F18 · Message thread** — `/messages/thread/:id`. Bubbles, reply composer, edit, mark-read, members panel, flag.

**F19 · Moderation queue** — `/moderation`. Active queue / history; distinct Dismiss / Escalate / Remove / Restore; 10s local undo; empty queue is the default captured view.

**F20 · Analytics hub** — `/analytics`. Tabs Revenue / Users / Projects / Requests + 7d/30d/90d/1y. Labelled charts, sparse states, CSV export (A7).

**F21 · Blog** — `/content`. Tabs Posts / Comments / Pending / Reported / Analytics / Taxonomy. Editor Write/Split/Preview + toolbar + autosave + publish guard. Creation grammar is `/content/posts/new` and `/content/posts/:id/edit` (C11).

**F22 · Portfolio studio** — `/portfolio`. Items / Categories / Analytics. Listing + edit + new + analytics; full-window editor with section nav; media reorder; privacy.

**F23 · Media library** — `/media`. Storage / Quarantine / Analytics; type filters (IMAGE/DOCUMENT/VIDEO/ARCHIVE) + source filters; preview card; asset details; share link; edit metadata; list/card views; quarantine reason + restore.

**F24 · System configuration** — `/system`. Tabs Health / Config / Features / Jobs / Templates / Operations. Operator profile (name, email, phone, timezone, language, currency, theme, notifications). Feature flags toggle; jobs retry/cancel; email template editor + preview; cache clear; maintenance mode.

**F25 · Integrations + audit** — `/integrations` (webhooks + add form + deliveries + test + enable/disable) and `/audit` (audit list + filters + row detail + stats + export).

## Cross-cutting states (every family)
loading = skeleton (never spinner-only) · empty = teaches next step · error = what/why/action + retry · degraded = banner + partial UI (A11) · no-JS = content + links reachable.
