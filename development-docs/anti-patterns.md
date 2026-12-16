# Anti-patterns

Dead ends this element has already paid for. One entry per measured failure, newest on top: the symptom, the cause, the cure — and in
the cure, the sign that warns before the same failure comes again. An entry is written after a failure was measured, never as a
precaution: the template hands every new element this table empty.

| Symptom | Cause | Cure |
|---|---|---|

- **A `.mjs` helper whose answer is read by a `.ts` route after `if (!r.ok) return`** (978, release v2.2.60 failed its build): the
  inferred `ok: boolean` never narrows, and `npm run prebuild` runs no type check, so only the deploy's `next build` sees it. Give such
  answers JSDoc typedefs with literal `ok: true` / `ok: false`, and prove a new door with `npx tsc --noEmit` before «done».
