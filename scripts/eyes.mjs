// npm run eyes -- <address> [--click "<text or css>"]… [--measure "<css>"]… [--top] [--width 390] [--dark] [--full] — the eyes of this
// element's agent (node step 648): a browser with no window opens a page, clicks, takes a screenshot and tells what lies on top of what.
//
// The node keeps ONE browser for all its elements, like REA and the study browser (`npm run study`). Two ways to it, the same answer:
// - the core's `scripts/eyes.mjs` is readable from here (the person's computer) — it is run directly and may open any address;
// - it is not (a dedicated server: this element runs as its own user behind the wall — core step 963, fractera.ai's report 2026-12-13) —
//   the core's door `POST /api/node/eyes` with this element's own key looks at a page of THIS element's own server only: give a path
//   («/en», «/ru/tg») or `http://localhost:<your port>/…`. No model, no agent woken, nobody's tokens.
// The screenshot lands in THIS element's `logs/eyes/` (outside git) — open the PNG and look at it. How to use it — skill `use-eyes`.
// The owner, 2026-11-04: «Давай добавим возможность play Wing для рут и стартового кастомного шаблона» — after an interface was shown to
// him broken because it was proven by its classes in the build, not seen.
import { spawnSync } from 'node:child_process'
import { accessSync, constants, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const NODE = resolve(ROOT, '..', '..', '..') // an element lives at <node>/WEB4-ITEMS/<kind>/<id>
const file = join(NODE, 'scripts', 'eyes.mjs')
const args = process.argv.slice(2)

if (!args.includes('--out')) {
  const dir = join(ROOT, 'logs', 'eyes')
  mkdirSync(dir, { recursive: true })
  args.push('--out', join(dir, `${new Date().toISOString().replace(/[:.]/g, '-')}.png`))
}

let readable = false
try { accessSync(file, constants.R_OK); readable = true } catch { /* behind the wall, or no such file — the door below */ }

if (readable) {
  const env = {}
  for (const [k, v] of Object.entries(process.env)) if (v !== undefined && !/^(__NEXT|NEXT_|AGI_)/.test(k)) env[k] = v
  const r = spawnSync(process.execPath, [file, ...args], { cwd: NODE, env, stdio: 'inherit', windowsHide: true })
  process.exit(r.status ?? 1)
}

// ── through the core's door ──────────────────────────────────────────────────────────────────────────────────────────────────────────
const fail = (msg, code = 3) => { console.log(`===EYES_FAILED=== ${msg}`); process.exit(code) }
function envFile() {
  const out = {}
  try {
    for (const line of readFileSync(join(ROOT, '.env.local'), 'utf8').split(/\r?\n/)) {
      const m = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/)
      if (m) out[m[1]] = m[2].trim()
    }
  } catch { /* no file — the process environment only */ }
  return out
}
const env = { ...envFile(), ...process.env }
function ownId() {
  try { const id = JSON.parse(readFileSync(join(ROOT, 'OWN-SERVICE-PROPS', 'OWN-SERVICE-PROPS.json'), 'utf8')).id; if (typeof id === 'string' && id) return id } catch { /* no passport */ }
  return env.ITEM_ID?.trim() || null
}
function coreUrl() {
  const domainFile = env.NODE_DOMAIN_FILE?.trim()
  if (domainFile) {
    try {
      const rt = JSON.parse(readFileSync(join(dirname(dirname(domainFile)), 'logs', 'runtime.json'), 'utf8'))
      if (Number.isInteger(rt.port)) return `http://${typeof rt.hostname === 'string' && rt.hostname ? rt.hostname : 'localhost'}:${rt.port}`
    } catch { /* the node did not say its port */ }
  }
  const a = env.ARCHITECT_URL?.trim()
  return a && /^http:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/?$/.test(a) ? a.replace(/\/+$/, '') : null
}

const outAt = args.indexOf('--out')
const out = resolve(process.env.INIT_CWD || process.cwd(), args[outAt + 1])
args.splice(outAt, 2)
const at = args.findIndex((a, i) => !a.startsWith('--') && !/^--(click|measure|width|height|wait|locale)$/.test(args[i - 1] ?? ''))
if (at < 0) fail('npm run eyes -- </path of your own page, like /en> [--width 390] [--dark] [--full] [--click "…"] [--measure "<css>"]', 2)
const address = args[at]
args.splice(at, 1)

// The door looks only at this element's own server: a path, or localhost with this element's own port.
const port = String(env.PORT ?? '').trim()
let path = null
if (address.startsWith('/') && !address.startsWith('//')) path = address
else {
  try {
    const u = new URL(address)
    if (['localhost', '127.0.0.1', '[::1]'].includes(u.hostname) && port && u.port === port) path = `${u.pathname}${u.search}${u.hash}`
  } catch { /* not an address */ }
}
if (!path) fail(`this element runs behind the server's wall: the node's eyes look only at YOUR OWN pages — give a path like /en (or http://localhost:${port || '<your port>'}/en). Another element's page is its own agent's to look at.`, 2)

const id = ownId()
const core = coreUrl()
const key = env.SETTINGS_SECRET?.trim()
if (!id) fail('this element has no id (OWN-SERVICE-PROPS/OWN-SERVICE-PROPS.json → id)')
if (!core || !key) fail('the core is unknown here (NODE_DOMAIN_FILE → logs/runtime.json, SETTINGS_SECRET in .env.local)')

let r
try {
  r = await fetch(`${core}/api/node/eyes`, { method: 'POST', headers: { 'content-type': 'application/json', 'x-node-key': key }, body: JSON.stringify({ from: id, path, args }), signal: AbortSignal.timeout(180_000) })
} catch (e) { fail(`the core did not answer (${String(e?.message ?? e).split('\n')[0]}) — try again in a minute`) }
if (r.status === 404) fail(`this node's core has no eyes door yet (${existsSync(file) ? 'its scripts are behind the wall' : 'no scripts/eyes.mjs'}): the architect updates the node to Fractera 1.3.42 or later`)
const b = await r.json().catch(() => ({}))
if (!b || typeof b !== 'object') fail(`the core answered ${r.status} with no body`)
if (b.png) { mkdirSync(dirname(out), { recursive: true }); writeFileSync(out, Buffer.from(b.png, 'base64')) }
for (const line of Array.isArray(b.lines) ? b.lines : []) console.log(line === 'скриншот: <file>' ? `скриншот: ${out}` : line)
if (!b.ok) fail(b.reason ? `the door refused: ${b.reason}` : 'the page was not seen — the lines above say why', 1)
