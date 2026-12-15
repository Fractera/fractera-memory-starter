// @api show or clear a deleted element's place in memory
import { timingSafeEqual } from "node:crypto"
import { NextRequest, NextResponse } from "next/server"

import { checkElementId, heldOf, purgeElement } from "@/lib/memory/element-purge.mjs"

// Node step 978: the core's deletion door clears an element's place in the memory. The node's data key only (X-Data-Secret) — the core;
// an element's own key is refused (403): no element clears another's place, nor its own past the core. From the internet — 404.
// What is removed and what is not (the graph space, the vectors) — `lib/memory/element-purge.mjs`.
export const dynamic = "force-dynamic"
export const runtime = "nodejs"

function same(given: string | null, expected: string | undefined) {
  if (!given || !expected) return false
  const a = Buffer.from(given)
  const b = Buffer.from(expected)
  return a.length === b.length && timingSafeEqual(a, b)
}

async function handle(req: NextRequest, method: "GET" | "DELETE") {
  if (req.headers.get("cf-ray")) return NextResponse.json({ error: "Not found" }, { status: 404 })
  if (req.headers.get("x-element-key")) {
    return NextResponse.json({ ok: false, error: "node-key-only", why: "only the node's data key (X-Data-Secret) opens this door" }, { status: 403 })
  }
  if (!same(req.headers.get("x-data-secret"), process.env.DATA_SECRET)) {
    return NextResponse.json({ ok: false, error: "no-key", why: "X-Data-Secret is required" }, { status: 401 })
  }
  const checked = checkElementId(req.nextUrl.searchParams.get("element"))
  if (!checked.ok) return NextResponse.json(checked, { status: 400 })
  const r = method === "GET" ? await heldOf(checked.id) : await purgeElement(checked.id)
  if (!r.ok) return NextResponse.json(r, { status: 502 })
  const { ok, element, ...rest } = r
  return NextResponse.json({ ok, element, [method === "GET" ? "held" : "removed"]: rest })
}

export const GET = (req: NextRequest) => handle(req, "GET")
export const DELETE = (req: NextRequest) => handle(req, "DELETE")
