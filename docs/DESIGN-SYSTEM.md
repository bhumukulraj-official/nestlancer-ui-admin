# Operator console — design system (locked)

Source of truth: `ui-designing-admin-dashboard/admin-portal-prompt.md` §5 (locked) + measured live console tokens (`nestlancer-admin-pages-html/audit-metadata.json`). Tokens live in `design/tokens.css` and `design/tokens.json`. **Import as-is; do not fork.**

## 1. Colour — ONE teal ramp

| Token | Value | Use |
|---|---|---|
| `--brand-600` / `--primary` | `#0c7963` | primary buttons, active nav, links, focus, control borders |
| `--primary-hover` | `#0a5f4e` | hover/pressed |
| `--primary-active` | `#084c3f` | active |
| `--primary-tint` | `#e6f4ef` | selected/active tint, chips |
| `--background` | `#f4f6f9` | page canvas |
| `--card` | `#ffffff` | cards, forms, dialogs, header |
| `--muted` | `#eef2f6` | quiet fills |
| `--border` | `#dfe6ee` | decorative borders |
| `--foreground` | `#1a2433` | headings, primary copy |
| `--muted-foreground` | `#54657a` | secondary copy, meta |
| `--sidebar-bg` | `#f3f4f7` | sidebar |
| `--sidebar-active` | `rgba(12,121,99,.10)` | active nav item |
| `--sidebar-section` | `#6a7381` | section labels |

Status (bg tint + darkened AA text + border — never colour alone):
success `#e5f6ec/#166534/#86c9a3` · warning `#fdf3e0/#7a5200/#e8c477` · error `#fdecec/#b42318/#f0a8a0` · info `#e6f4fd/#0c5d8a/#8fcbe8` · purple `#f1e8fd/#5b21b6/#c4a8ef` · neutral `#eef2f6/#3f4c5e/#c3cedb`.

Dark mode (`[data-theme="dark"]`): canvas `#0b1220`, card `#101a2c`, muted `#152238`, border `#22334c`, foreground `#e8eef4`, muted `#9fb0c3`, sidebar `#0d1526`, primary `#14a07c`, hover `#1abc8f`, status text brightened.

**Bans:** a second brand hue (especially blue), purple/neon decoration, CDN/framework, external font/chart requests, raw `bg-white`/`gray-*` card classes, gradient soup, glass over dense tables.

## 2. Type

Inter (system stack, no webfont fetch). Mono (`--mono`) for IDs, references, timestamps, versions, amounts in ledgers.

| Role | Size |
|---|---|
| H1 (money/counts at stake) | 32–40px, tight tracking, `tabular-nums` for money |
| H2 | 20–24px |
| Card title | 15–17px |
| Body | 13–15px |
| Meta | 12px |
| Micro | 11px (never below) |

## 3. Shape & motion

radius 4 / 6 / 8 / 20 · shadows `--shadow-xs/sm` · motion transform/opacity only (+ one `stroke-dashoffset` exception for steppers/timelines) · `--duration-fast 150ms`, `--duration-normal 280ms`, spring ease · `prefers-reduced-motion` kills it.

## 4. Shell

- **Sidebar** 228px, light (`--sidebar-bg`), brand row + "Operator Console" tag, sections **Operations / Content / System**, 18 items (see `design/screen-manifest.json`). Active item = teal tint + left bar + teal text. Collapse/expand control in the header (`aria-controls`, `aria-expanded`); collapsed = icon rail with accessible names. Mobile = off-canvas drawer + scrim, Escape, focus handling.
- **Header** 52px sticky: breadcrumb, ⌘K search, theme toggle, alerts bell, operator menu.
- **Content**: fluid — 100% of viewport after the sidebar; **no centered max-width** for authenticated pages. Reading columns/forms/overlays keep sensible widths.

## 5. Components (define once, reuse)

| Component | Required states |
|---|---|
| Sidebar + header + breadcrumb + ⌘K + theme + bells + operator menu | expanded/collapsed, mobile drawer, badges, dark |
| Needs-attention strip + hero KPI | drill-down cells, age badges, zero state |
| Queues (requests/contact/verification/disputes/moderation) | bulk bar, keyboard triage, saved views, SLA badges, next-item loop, skeleton/empty/error |
| Tables (users/quotes/payments/audit/media) | search + filter + sort + pagination + totals + row actions, one table, card fallback, empty/error |
| Tabs | `role=tablist`, arrow keys, deep-linkable |
| Status badge / stepper / timeline | icon + colour + text @ AA |
| Buttons (primary/secondary/ghost/destructive/icon) | default/hover/focus/active/disabled/loading |
| Safety dialogs (impersonate/deactivate/set-password/revoke) | reason-required, safeguard copy, audit note, Esc |
| Forms (webhook/quota/capacity/templates/legal) | labels, inline validation, help text, styled dropzone |
| Quote stepper + line-item library | Scope/Pricing/Terms, schedule variants, duplicate-phase honesty |
| Content editor (Write/Split/Preview) | toolbar, autosave, preview parity, publish guard |
| Media grid + quarantine | type/source filters, preview card, quarantine reason + restore |
| Analytics charts | labelled axes, sparse states, CSV export |
| Command palette | operator actions, ↑↓↵ esc |
| Toasts + degraded banner (A11) | live region, retry + support CTA, undo window where destructive |
| Auth card (F01) | single form or email→password, Show/Hide + Caps Lock, forgot link, consent line, `role=alert` error with focus, 2FA step, © 2026 + Secured·HTTPS |

## 6. Accessibility (WCAG 2.2 AA, both themes)

Skip link · one `h1` · correct heading order · landmarks `header/nav/main/aside/footer` · real lists/tables · `:focus-visible` 2px `--primary` + 2px offset · body ≥13px (≥14 preferred), nothing <11px · text ≥4.5:1, UI boundaries ≥3:1 · 44px targets preferred (24px min) · status never colour-alone.

## 7. Required additions (from the research report)

- **P1 (all pages):** A1 bulk bar · A2 keyboard triage · A3 saved views · A4 SLA/age badges · A5 next-item loop.
- **P2:** A6 payment detail · A7 exports · A8 Ask-AI · A9 operator digest · A10 density toggle · **A11 degraded banner**.
- **P3:** A12 webhook log+replay · A13 ops-health grid · A14 PWA · A15 per-operator permissions.
- **KEEP everywhere:** needs-attention strip, reason-required safety dialogs, payments 5-tab model + installment bars, quote stepper + line-item library, requests capacity card, ⌘K palette, honest microcopy, teal+Inter identity, settlement transparency.
