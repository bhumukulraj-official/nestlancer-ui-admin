#!/usr/bin/env node
/**
 * Offline validation for the nestlancer-ui-admin scaffold.
 * No network, no dependencies. Run: npm run validate
 *
 * Checks: token lock (teal only, no blue), screen manifest integrity (25 families,
 * unique ids/routes), required docs, package scripts, and the scaffold boundary
 * (src/ intentionally absent until the build step).
 */
import { readFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(join(root, p), 'utf8')
const exists = (p) => existsSync(join(root, p))

let pass = 0
const fails = []
const ok = (m) => { pass++; console.log(`  ok   ${m}`) }
const bad = (m) => { fails.push(m); console.error(`  FAIL ${m}`) }
const check = (cond, m) => (cond ? ok(m) : bad(m))

console.log('nestlancer-ui-admin — scaffold validation\n')

// ---- package.json ----
try {
  const pkg = JSON.parse(read('package.json'))
  check(pkg.name === 'nestlancer-ui-admin', 'package name')
  for (const s of ['dev', 'build', 'typecheck', 'validate']) check(!!pkg.scripts?.[s], `script "${s}"`)
  check(!!pkg.dependencies?.react && !!pkg.dependencies?.['react-dom'], 'react deps')
  check(!!pkg.dependencies?.['lucide-react'], 'lucide-react dep')
} catch (e) { bad(`package.json parses (${e.message})`) }

// ---- tokens ----
try {
  const t = JSON.parse(read('design/tokens.json'))
  const c = t.color
  check(c.primary === '#0c7963', 'primary is locked teal #0c7963')
  check(c.brand['600'] === '#0c7963', 'brand-600 teal')
  check(c.background === '#f4f6f9', 'background neutral')
  check(c.sidebarBg === '#f3f4f7', 'sidebar background')
  // The ban is on a second BRAND hue (esp. blue) — status info/purple hues are allowed.
  const isBlue = (h) => {
    const r = parseInt(h.slice(1, 3), 16), g = parseInt(h.slice(3, 5), 16), b = parseInt(h.slice(5, 7), 16)
    return b > 150 && b > r + 40 && b > g + 20
  }
  const brandTokens = [c.primary, c.brand['500'], c.brand['600'], c.brand['700'], c.brand['800'], c.ring, c.primaryHover, c.primaryActive]
  const brandBlues = brandTokens.filter((h) => typeof h === 'string' && isBlue(h))
  check(brandBlues.length === 0, `no blue in brand/primary tokens (found ${brandBlues.join(', ') || 'none'})`)
  check(c.status.info.text === '#0c5d8a' && c.status.purple.text === '#5b21b6', 'status info/purple hues retained')
} catch (e) { bad(`design/tokens.json parses (${e.message})`) }

try {
  const css = read('design/tokens.css')
  check(css.includes('--primary: var(--brand-600)') || css.includes('--primary: #0c7963'), 'tokens.css defines --primary teal')
  check(css.includes('--brand-600: #0c7963'), 'tokens.css defines brand-600 teal')
  check(css.includes('[data-theme="dark"]'), 'tokens.css has dark mode')
} catch (e) { bad(`design/tokens.css reads (${e.message})`) }

// ---- screen manifest ----
try {
  const m = JSON.parse(read('design/screen-manifest.json'))
  const fams = m.families ?? []
  check(fams.length === 25, `25 families (found ${fams.length})`)
  const ids = fams.map((f) => f.id)
  check(new Set(ids).size === ids.length, 'family ids unique')
  check(ids.join(',') === Array.from({ length: 25 }, (_, i) => `F${String(i + 1).padStart(2, '0')}`).join(','), 'family ids F01..F25 in order')
  check(fams.every((f) => f.route && f.api?.length), 'every family has route + api')
  const nav = m.shell?.nav ?? []
  check(nav.length === 18, `sidebar nav has 18 items (found ${nav.length})`)
  check(['Operations', 'Content', 'System'].every((s) => nav.some((n) => n.section === s)), 'sidebar sections Operations/Content/System')
} catch (e) { bad(`design/screen-manifest.json parses (${e.message})`) }

// ---- docs ----
for (const d of ['ANALYSIS.md', 'DESIGN-SYSTEM.md', 'API-MAP.md', 'PAGE-SKELETONS.md', 'BUILD-BRIEF.md', 'DECISIONS.md']) {
  check(exists(`docs/${d}`), `docs/${d}`)
}
check(exists('README.md'), 'README.md')

// ---- scaffold boundary ----
check(!exists('src'), 'src/ absent at scaffold stage (expected until build step)')
check(read('.gitignore').includes('node_modules/'), '.gitignore excludes node_modules')
check(exists('design/fixtures') && exists('design/refs'), 'design/fixtures + design/refs present')

console.log(`\n${pass} passed, ${fails.length} failed`)
if (fails.length) { console.error('\nFAILURES:\n' + fails.map((f) => ` - ${f}`).join('\n')); process.exit(1) }
console.log('Scaffold OK.')
