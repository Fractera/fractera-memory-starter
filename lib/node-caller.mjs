// WHO CALLS A NEIGHBOUR DOOR (core step 922-4). The header `X-Node-Key` of a door meant for the neighbours of this node holds either
// (a) the node key — this element's `SETTINGS_SECRET`, as before; or (b) the calling element's OWN key `<id>.<mac>` (654-1): since core
// step 818-7d the core answers a caller asking for a key to a preinstalled native with `key: null`, and the caller presents its own key,
// because a native holds the node's `DATA_SECRET` and checks it with no list and no call to the core (`elementOf`, HMAC, constant time).
// 🔒 (c) An element key is never taken from the internet path: a call through the Cloudflare tunnel or to a non-loopback host gets no
// element. 🔒 A key whose id is not an element of this node's registry is refused even with a right mac.
// Pure, no Next: the door wrapper is `lib/node-key.ts`, the proof `lib/node-caller.test.mjs`.
import { timingSafeEqual } from "node:crypto"
import { elementOf } from "./memory/element-key.mjs"

function same(given, expected) {
  if (!given || !expected) return false
  const a = Buffer.from(String(given))
  const b = Buffer.from(String(expected))
  return a.length === b.length && timingSafeEqual(a, b)
}

/**
 * @param {{ given: string | null, nodeSecret?: string, dataSecret?: string, outside: boolean, known: (id: string) => boolean }} o
 * @returns {{ ok: true, by: "node" } | { ok: true, by: "element", element: string } | { ok: false }}
 */
export function nodeCaller({ given, nodeSecret, dataSecret, outside, known }) {
  if (!given) return { ok: false }
  if (same(given, nodeSecret)) return { ok: true, by: "node" }
  if (outside) return { ok: false }
  const id = elementOf(given, dataSecret)
  if (!id || !known(id)) return { ok: false }
  return { ok: true, by: "element", element: id }
}

export const REFUSAL = "Unauthenticated: send the node key or your element own key in the X-Node-Key header"
