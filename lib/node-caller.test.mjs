// 922-4: the proof of `lib/node-caller.mjs` — who may pass a neighbour door with `X-Node-Key`. Run: npm run test:node-caller.
import { elementKeyOf } from "./memory/element-key.mjs"
import { nodeCaller } from "./node-caller.mjs"

const NODE = "node-settings-secret", DATA = "node-data-secret"
const known = (id) => ["root", "a7v66"].includes(id)
const call = (given, outside = false) => nodeCaller({ given, nodeSecret: NODE, dataSecret: DATA, outside, known })
const fails = []
const ok = (cond, what) => { console.log(`${cond ? "✓" : "✗"} ${what}`); if (!cond) fails.push(what) }

ok(call(NODE).ok && call(NODE).by === "node", "(a) the node key passes")
const r = call(elementKeyOf("a7v66", DATA))
ok(r.ok && r.by === "element" && r.element === "a7v66", "(b) a neighbour's own key passes and names the caller")
ok(!call(elementKeyOf("a7v66", DATA), true).ok, "(c) an element key from the internet path is refused")
ok(call(NODE, true).ok, "(c) the node key keeps its old meaning on any path (the visibility gate stands before it)")
ok(!call("wrong-key").ok, "negative: a wrong key is refused")
ok(!call(elementKeyOf("a7v66", "another-node")).ok, "negative: a key of another node is refused")
ok(!call(elementKeyOf("ghost", DATA)).ok, "negative: a key of a non-existent element is refused, even with a right mac")
ok(!call(`ghost.${elementKeyOf("a7v66", DATA).split(".")[1]}`).ok, "negative: a mac moved to another id is refused")
ok(!call(elementKeyOf("a7v66", DATA).slice(0, -1)).ok, "negative: a cut mac is refused")
ok(!call(null).ok && !call("").ok, "negative: no key is refused")
ok(!nodeCaller({ given: elementKeyOf("root", ""), nodeSecret: NODE, dataSecret: "", outside: false, known }).ok, "negative: no DATA_SECRET — no element key passes")

if (fails.length) { console.error(`✗ node-caller: ${fails.length} failed`); process.exit(1) }
console.log("✓ node-caller: 11 checks passed")
