# Decisions — operator console

Selections made for the `nestlancer-ui-admin` scaffold, and what remains open.

## Selected
| Decision | Choice | Why |
|---|---|---|
| Stack | React 18 + TS + Vite + lucide-react + recharts | Mirrors the working `nestlancer-ui-client`; team already has the pattern. |
| Routing | Hash router | Deep links work in any static preview without server rewrites. |
| Data | Fixture-first, data-adapter seam | Matches the approved client prototype; no live API/auth/secrets needed to judge the UI. |
| Colour | Teal `#0c7963` only | Locked operator-console system; client stays blue by documented decision. |
| Tokens | `design/tokens.css` (locked §5.2) | Single source; import as-is. |
| Shell | 228px light sidebar, Operations/Content/System, 52px header | Measured from the live console + lab shell. |
| Scope | All 25 families F01–F25 | Owner selected "all 25". |
| `src/` | Not created yet | Owner instruction: scaffold only; pages come in the build step. |
| Ports | 5174 dev / 4174 preview | 5173 is the client portal. |

## Open / not claimed
- Production branding/font/dark-mode sign-off (tokens are from the lab + live console, not an approved brand board).
- Live API contract parity beyond the committed gateway route list and Swagger mirror; the running gateway's `GET /docs-all-json` supersedes committed specs.
- Backend authorization: a demo button or path does not confer operator permission.
- Real uploads, payments, signatures, email/SMS sending — out of scope for the prototype.
- Accessibility: automated checks + best practice only; no manual screen-reader study or WCAG certification claimed.
- The 119 `.webp` screenshots were analysed via DOM snapshots + audit metadata + lab HTML, not by eye (agent has no vision). Human spot-check recommended before production.

## Carry-forward rules (from the lab)
- Never retype captured text; inline the extracted fixture.
- Never default a value the capture did not serialise.
- Unknown / unavailable / uncounted / zero are different states — never show zero for an unknown source.
- Destructive prototype controls: confirm + audit copy + local undo window; never claim a server mutation.
- Do not invent features: Gate-S current UI + report ADDs + Swagger only.
