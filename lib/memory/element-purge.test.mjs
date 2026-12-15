// Node step 978: the memory clears a deleted element's place and nothing else. A fake id in a temporary folder; the negative control —
// a neighbour whose id starts the same, the architect's own files and the reserved names stay untouched.
// Run: npm run test:memory-element (the rows part asks the node's data layer for the fake id — it holds none).
import assert from "node:assert/strict"
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { checkElementId, heldOf, purgeElement } from "./element-purge.mjs"

const dir = mkdtempSync(join(tmpdir(), "memory-978-"))
const put = (name, text) => writeFileSync(join(dir, name), text)
const FAKE = "zzfake978"
put(`memory-log--${FAKE}.md`, "# journal\n")
put(`graph-labels--${FAKE}.json`, "[\"a\"]")
put(`memory-said--${FAKE}.jsonl`, "{}\n")
put(`memory-log--${FAKE}x.md`, "neighbour")      // a neighbour «zzfake978x»: must stay
put("memory-log.md", "the architect")           // the space node: must stay
put("graph-labels.json", "[]")
put(`${FAKE}.md`, "no tail")                     // not a per-space file: must stay

try {
  for (const bad of ["", "Abcde", "ab", "1abcd", "abc-de", "build", "../etc", "a".repeat(25), "memory"]) {
    assert.equal(checkElementId(bad).ok, false, `«${bad}» must be refused`)
  }
  assert.equal(checkElementId(FAKE).ok, true)

  const held = await heldOf(FAKE, { dir })
  assert.equal(held.ok, true, JSON.stringify(held))
  assert.deepEqual(held.files.map((f) => f.name).sort(), [`graph-labels--${FAKE}.json`, `memory-log--${FAKE}.md`, `memory-said--${FAKE}.jsonl`])
  assert.equal(held.rows.messages, 0)
  assert.equal(held.count, 3)
  assert.ok(existsSync(join(dir, `memory-log--${FAKE}.md`)), "GET changes nothing")

  const removed = await purgeElement(FAKE, { dir })
  assert.equal(removed.ok, true)
  assert.equal(removed.count, 3)
  assert.equal(removed.bytes, held.bytes)
  for (const f of held.files) assert.equal(existsSync(join(dir, f.name)), false, `${f.name} removed`)
  for (const kept of [`memory-log--${FAKE}x.md`, "memory-log.md", "graph-labels.json", `${FAKE}.md`]) {
    assert.ok(existsSync(join(dir, kept)), `${kept} must stay`)
  }
  const again = await heldOf(FAKE, { dir })
  assert.equal(again.count, 0, "nothing left")
  console.log(`ok: held ${held.count} (${held.bytes} B), removed ${removed.count}, neighbour and the architect's files kept, 9 bad ids refused`)
} finally {
  rmSync(dir, { recursive: true, force: true })
}
