// THE NODE KEY OF A DOOR (node step 548-16). One check for every door that the other elements of the node call: the header
// `X-Node-Key` against this element's `SETTINGS_SECRET`, compared in constant time. A door made by `npm run door:add` imports it;
// before 548-16 every door repeated these lines (app/api/a2a/route.ts and the doors agents wrote).
//
// 🔒 The gate of `proxy.ts` lets a call on the machine's loopback through (`lib/auth/owner-at-machine.ts`) — a neighbour calls
// http://127.0.0.1:<port>/api/<door>. From the internet the gate asks for a session first, so a node door stays inside the node.
//
// 922-4: a neighbour may present ITS OWN element key `<id>.<mac>` instead of the node key — the core answers a caller asking for a key
// to a preinstalled native with `key: null` (818-7d). Pass the request's headers and such a key is checked against `DATA_SECRET`;
// never on the internet path. The logic — `lib/node-caller.mjs`.
import { NextResponse } from "next/server"
import { fromOutside } from "@/lib/a2a/boundary"
import { registry } from "@/lib/memory/node.mjs"
import { nodeCaller, REFUSAL } from "@/lib/node-caller.mjs"

export const NO_STORE = { "Cache-Control": "no-store" }
export const NEED_KEY = REFUSAL

export type NodeCaller = { ok: true; by: "node" } | { ok: true; by: "element"; element: string } | { ok: false }

/** Who calls: the node key, or (with headers, loopback only) an element of this node by its own key. */
export function nodeCallerOf(given: string | null, headers?: Headers): NodeCaller {
  return nodeCaller({
    given,
    nodeSecret: process.env.SETTINGS_SECRET ?? "",
    dataSecret: headers ? process.env.DATA_SECRET ?? "" : "",
    outside: headers ? fromOutside(headers) : true,
    known: (id: string) => registry().services.some((e: { id?: string }) => e.id === id),
  }) as NodeCaller
}

export function nodeKeyOk(given: string | null, headers?: Headers): boolean {
  return nodeCallerOf(given, headers).ok
}

/** The answer to a call without the node key: the reason and the header the caller needs. */
export function needNodeKey() {
  return NextResponse.json(
    { error: "bad_key", reason: "send the node key or your element own key in the X-Node-Key header" },
    { status: 401, headers: { ...NO_STORE, "WWW-Authenticate": 'ApiKey header="X-Node-Key"' } },
  )
}
