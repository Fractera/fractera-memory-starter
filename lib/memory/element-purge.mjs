// AN ELEMENT'S PLACE IN THE MEMORY, WHEN THE ELEMENT IS DELETED (node step 978).
//
// 🎯 Roma, 2026-12-15: «Почини удаление, чтобы чистило хранилища». After «Рома 2» (dqtfc) was deleted its journal and its label index
// stayed in the memory's data folder. The core's deletion door now asks this door to clear what the memory itself keeps of that element.
// 🔒 ONLY WHAT IS THE MEMORY'S OWN: the files `<name>--<id>.<ext>` in its data folder (the journal, the label index, any later per-space
// file) and the element's rows of its own tables (`messages_that_came_into_memory` with `space = <id>`, their links and registry rows).
// 🛑 NOT THE GRAPH SPACE `memory-<id>` (the graph element's store) and NOT THE VECTOR COLLECTIONS `…--<id>` (the vectors element's):
// each owner gets its own door from the core; reaching into a neighbour's store would be the shortcut the node forbids.
// 🛑 THE ARCHITECT'S OWN MEMORY IS NEVER TOUCHED: the space `node` (files without a tail) and the names of the main agent are refused.
import { readdirSync, statSync, unlinkSync } from "node:fs"
import { join } from "node:path"
import { DATA_DIR } from "./node.mjs"
import { LINKS, MESSAGES, REGISTRY } from "./messages.mjs"
import { NODE_SPACE } from "./space.mjs"
import { sql } from "./store.mjs"

/** The id an element of the node has (the core's rule); the space names of the main agent never pass. */
export const ELEMENT_ID = /^[a-z][a-z0-9]{4,23}$/

// The answers are discriminated unions on the literal `ok` (release v2.2.60 failed its build: an inferred `ok: boolean` does not narrow
// after `if (!r.ok) return`, so the route could not read `element`).
/** @typedef {{ ok: false, error: string, why: any }} PurgeFail */
/** @typedef {{ ok: true, id: string } | PurgeFail} CheckedId */
/** @typedef {{ ok: true, element: string, count: number, bytes: number, files: { name: string, bytes: number }[], rows: { messages: number, links: number, registry: number } }} PurgeHeld */
const RESERVED = new Set([NODE_SPACE, "build", "core", "memory"])

/** @returns {CheckedId} */
export function checkElementId(id) {
  const s = String(id ?? "")
  if (!ELEMENT_ID.test(s)) return { ok: false, error: "bad-element", why: "element is ^[a-z][a-z0-9]{4,23}$" }
  if (RESERVED.has(s)) return { ok: false, error: "reserved-element", why: `«${s}» is the architect's own memory or the memory itself` }
  return { ok: true, id: s }
}

/** The element's files in the data folder: `<name>--<id>` with any extension; the id has no dash, so `--abc12.` never matches `abc123`. */
function filesOf(id, dir = DATA_DIR) {
  const re = new RegExp(`^[a-z0-9][a-z0-9_-]*--${id}(\\.[a-z0-9.]+)?$`)
  let names = []
  try { names = readdirSync(dir) } catch { return [] }
  const out = []
  for (const name of names) {
    if (!re.test(name)) continue
    const path = join(dir, name)
    try {
      const st = statSync(path)
      if (st.isFile()) out.push({ name, path, bytes: st.size })
    } catch { /* gone between the list and the stat */ }
  }
  return out
}

async function tableExists(name) {
  const r = await sql(`SELECT name FROM sqlite_master WHERE type = 'table' AND name = ?`, [name])
  return r.ok && (r.rows ?? []).length > 0
}

/** The element's rows of the memory's own tables; a table not born yet holds nothing. */
async function rowsOf(id) {
  if (!(await tableExists(MESSAGES))) return { ok: true, messages: 0, links: 0, registry: 0, bytes: 0 }
  const own = `SELECT id FROM ${MESSAGES} WHERE space = ?`
  const m = await sql(
    `SELECT COUNT(*) AS n, COALESCE(SUM(LENGTH(COALESCE(title,'')) + LENGTH(COALESCE(summary,'')) + LENGTH(COALESCE(tags,'')) + LENGTH(COALESCE(answer_chain,''))), 0) AS b FROM ${MESSAGES} WHERE space = ?`,
    [id],
  )
  if (!m.ok) return m
  let links = 0
  if (await tableExists(LINKS)) {
    const l = await sql(`SELECT COUNT(*) AS n FROM ${LINKS} WHERE message_id IN (${own}) OR previous_message_id IN (${own})`, [id, id])
    if (!l.ok) return l
    links = Number(l.rows?.[0]?.n ?? 0)
  }
  let registry = 0
  if (await tableExists(REGISTRY)) {
    const g = await sql(`SELECT COUNT(*) AS n FROM ${REGISTRY} WHERE message_id IN (${own})`, [id])
    if (!g.ok) return g
    registry = Number(g.rows?.[0]?.n ?? 0)
  }
  return { ok: true, messages: Number(m.rows?.[0]?.n ?? 0), links, registry, bytes: Number(m.rows?.[0]?.b ?? 0) }
}

/** @returns {PurgeHeld} */
function summary(id, files, rows) {
  const rowCount = rows.messages + rows.links + rows.registry
  return {
    ok: true,
    element: id,
    count: files.length + rowCount,
    bytes: files.reduce((s, f) => s + f.bytes, 0) + rows.bytes,
    files: files.map((f) => ({ name: f.name, bytes: f.bytes })),
    rows: { messages: rows.messages, links: rows.links, registry: rows.registry },
  }
}

/** What the memory holds of the element; nothing changes.
 * @returns {Promise<PurgeHeld | PurgeFail>} */
export async function heldOf(id, { dir } = {}) {
  const files = filesOf(id, dir)
  const rows = await rowsOf(id)
  if (!rows.ok) return { ok: false, error: "store-unreachable", why: rows.error }
  return summary(id, files, rows)
}

/** Remove the element's place: its rows first (links and registry before their messages), then its files.
 * @returns {Promise<PurgeHeld | PurgeFail>} */
export async function purgeElement(id, { dir } = {}) {
  const before = await rowsOf(id)
  if (!before.ok) return { ok: false, error: "store-unreachable", why: before.error }
  if (before.messages + before.links + before.registry > 0) {
    const own = `SELECT id FROM ${MESSAGES} WHERE space = ?`
    if (before.links) {
      const r = await sql(`DELETE FROM ${LINKS} WHERE message_id IN (${own}) OR previous_message_id IN (${own})`, [id, id])
      if (!r.ok) return { ok: false, error: "store-unreachable", why: r.error }
    }
    if (before.registry) {
      const r = await sql(`DELETE FROM ${REGISTRY} WHERE message_id IN (${own})`, [id])
      if (!r.ok) return { ok: false, error: "store-unreachable", why: r.error }
    }
    const r = await sql(`DELETE FROM ${MESSAGES} WHERE space = ?`, [id])
    if (!r.ok) return { ok: false, error: "store-unreachable", why: r.error }
  }
  const files = filesOf(id, dir)
  const removed = []
  for (const f of files) {
    try { unlinkSync(f.path); removed.push(f) } catch { /* already gone */ }
  }
  return summary(id, removed, before)
}
