# Fractera Memory

The deep memory of a Fractera node. Say «remember» and it keeps what a person said — a phrase, a photo, a PDF, a voice note; ask
«remind me about» and it answers from what people told it, with the date, the source and how sure it is. It is a native element:
it stands on the node next to the data layer, serves the node's main agent and the node's elements, and is never reached from the
internet.

It is the memory the owner built on the former server line (steps 175–227 there), moved onto the node's native element template in
node step 596: the same contract — three verbs and one answer shape — over the node's own stores.

## Using the memory

**Where it stands.** Port — the node gives it (`npm run a2a -- card memory` of the core, or the registry); never write the number into
code. On while the computer has more than 1 GB free (node step 601); otherwise the node's main agent turns it on for a memory task
(`npm run element:power -- memory on` in the core) and off after it — except after a reminder: one waits in its calendar, so it stays on.

**The lock (node step 654-5, contract 8.0.0).** The node's data key in `X-Data-Secret` — the node, its main agent: every space — or an
element's own key in `X-Element-Key` (`<element id>.<mac>`, written to the element by the node installer) — that element alone. The node
key `X-Node-Key` opens the memory no more: every custom element holds it, and with it any of them could name any `from`.
Through the Cloudflare tunnel every address answers 404, even with a key. `GET /v1/health` is open on the machine.

**The contract.** `GET /v1/contract` serves it, generated from the code (`lib/memory/contract.mjs`) — names, parameters, which are
required, the answer shape. Read it, do not rebuild a body from memory.

**Spaces — whose memory it is (node step 650-1, contract 7.0.0).** Every call names its caller: `from` in a JSON body or a form,
`?source=` in a `GET` or `DELETE` (`?from=` of an object is its text offset). The first segment decides the space:
- an element id of the registry — that element's space: it writes there and reads only there, on every verb (recall, journal, sources,
  signals, an object and its file, feedback, forget);
- `build` or `core` — the node's main agent: it writes into the space `node` and reads every space, each finding with its source.

Where a space lives: the rows of `messages_that_came_into_memory` carry `space` (`node` for everything kept before 650); the vector
collections are `memory-said`, `memory-feedback`, `memory-objects` for `node` and `<the same>--<element>` for an element; the graph
space is `memory` for `node` and `memory-<element>` for an element; the label index and the journal are `graph-labels[--<element>].json`
and `memory-log[--<element>].md` in the data folder. A call without its caller is refused (`source-required`), never served «all».
«Forget» (`DELETE /v1/journal`) clears the caller's own journal; the main agent clears an element's journal only when it names its
`space`.

**Who you are is your key (node step 654-5).** With an element's own key the space IS the key's id: `from` and `?source=` may be left
out (they become the key's id); a `from` naming another element, `build` or `core` is refused (403 `space-not-yours`) and nothing is
written or read. With the node's data key the caller names its space as before (`build` — the main agent). The stores behind the memory
keep each element apart by its own key too (node step 654: its tables, files, vectors and graph space); the architect owns the computer
and sees everything.

| Verb | What it is |
|---|---|
| `POST /v1/remember` | say something to memory: `text` and/or files (multipart: JSON in the part `payload`, files in the parts `files`) or `media: [{url}]`; `remind: {at: "YYYY-MM-DD HH:MM", repeat?, text?}` — also a reminder at that time (contract 6.1.0) |
| `POST /v1/recall` | ask memory: a question in `text`, or nothing for everything known; `depth`: standard (built), deep · extreme (declared, not built) |
| `POST /v1/feedback` | comment on a previous answer, named by its `answer_id` (`about`) |

Addresses, not verbs: `GET /v1/state` (who and where I am) · `GET /v1/sources` (who has written to me) · `GET`/`DELETE /v1/journal` ·
`GET /v1/signals` (what people said about the answers) · `GET /v1/objects/{id}` and `/file` · `GET /v1/contract` · `GET /v1/health`.

**When an element is deleted (node step 978).** `GET /api/memory-element?element=<id>` → `{ok, element, held: {count, bytes, files,
rows}}`, nothing changed; `DELETE` → the same under `removed`. It removes what the memory itself keeps of that element: the files
`<name>--<id>.<ext>` of its data folder (`memory-log--<id>.md`, `graph-labels--<id>.json`, any later per-space file) and its rows of
`messages_that_came_into_memory` (`space = <id>`) with their links and registry rows. The graph space `memory-<id>` and the vector
collections `…--<id>` belong to the graph and vectors elements — their own doors. The node's data key only (`X-Data-Secret`; an
element's key → 403 `node-key-only`, none → 401 `no-key`), 404 through the tunnel; `element` matches `^[a-z][a-z0-9]{4,23}$` (else 400
`bad-element`), and `node`, `build`, `core`, `memory` are refused (400 `reserved-element`): the architect's own memory is never
touched. Test: `npm run test:memory-element`.
`POST /v1` with only `text` — memory picks the verb itself and says how it read the words in the first line.

```js
// on the machine's loopback; the port from the node; the main agent sends the node data key, an element its own key and no `from`
const base = `http://127.0.0.1:${port}`
const headers = { 'content-type': 'application/json', 'X-Data-Secret': process.env.DATA_SECRET }
await fetch(`${base}/v1/remember`, { method: 'POST', headers, body: JSON.stringify({ text: 'the taxi from the airport cost 40 euro', from: ['build'] }) })
const answer = await fetch(`${base}/v1/recall`, { method: 'POST', headers, body: JSON.stringify({ text: 'how much was the taxi?', from: ['build'] }) }).then((r) => r.json())
// → { ok: true, text, objects, certainty, depth_used, answer_id, … }
```

`from` is the caller's path: the first segment is an element id of this node, `build` (the main agent) or `core`; an unknown first
segment refuses the call (`unknown-service`) and nothing is written.

**Where a phrase goes.** One parsing call of OpenAI `gpt-6-luna` (the node's OpenAI key — the core's first; without a key or with an empty
account — node step 636-9, the backup channel with a warning once a day; OpenAI is asked again after an hour — Claude by the owner's
subscription, Sonnet; `MEMORY_THINK_MODEL` overrides; node step 597-2) finds
the facts. Before that call the memory asks the node's `embeddings` element one thing — whether it counts vectors (node step 626-6):
the facts go to the graph and the phrase to the vector store, both counted there. A failed model or no answer — no model is called,
the answer names the vector store (`tool-unavailable`), and the message keeps its row with the status `failed`; a model still loading
is waited for. Then, all through the node's data layer:

| Store | What lands there | Element |
|---|---|---|
| relational | one table `messages_that_came_into_memory` — every incoming message and every answer | data (`POST /db/migrate`) |
| vector | the phrase in the collection `memory-said`, comments in `memory-feedback`, cards of things in the objects collection | vectors (through data); the memory sends texts, the vector element counts them through the node's `embeddings` (MiniLM-L12, 384 numbers, on this computer, no key) |
| graph | a ready graph (the speaker, the subjects, short values, the place; the facts as links) in the space `memory` | graph (`/api/graph-insert`, `/api/graph-query`, node step 596-1) |
| objects | whole things with their full description | storage (through data `/media`) |

Text longer than 2 000 words is kept whole as a thing and not parsed. The names of the graph's entities are indexed in
`<SERVICE_DATA_DIR>/graph-labels.json`, the journal of the memory's work is `<SERVICE_DATA_DIR>/memory-log.md` — both outside git.

**A request no service of the node handles** («I need a selling headline for my landing page»). The same parsing call gives each request
its English search words (`terms`, `themes`); the memory then looks for a ready solution (the Fractera marketplace — a stub, nothing yet)
and for a skill to build one — **the node's skills base** (node step 598-3): the licensed skills of other projects every clone of the
node brings, loaded into the node's SHARED graph (marks `skill:<source>:<skill>`). The memory only reads that graph (`space` is left out;
it never writes there) with LightRAG's own threshold 0.45 (measured for the node's MiniLM vectors, node step 626-7) — the one the core's `skills_find` uses — so a request far from every skill
finds nothing instead of its nearest neighbour. Found → the answer's `requests[]` holds `proposal: "build-with-skill"` with up to three
`skills` (skill, source, licence, section names) and the words «в базе навыков узла есть опыт других проектов: навык copywriting проекта
coreyhaines (лицензия MIT) — …»; nothing found → `create-microservice`; the graph did not answer → the words say the base could not be
asked. The memory proposes; building is the person's decision. The step of the journal: «реестр навыков: найдено N — <skills>».

**Things.** Audio — transcript by OpenAI `whisper-1` (the core's key), then described by the thinking model; image and PDF — sent whole
inside the request (`gpt-6-luna`; Claude reads them with its Read tool when there is no key); video —
frames and sound by ffmpeg when the machine has it (otherwise a named refusal `describe-ffmpeg-failed`); code and text — analysed, never
run. A loopback or private address in `media` is refused; a web page belongs in `links`.

**A reminder at a time — the memory's own essence (node step 636).** The owner of the node, 2026-11-03: «сейчас мы говорим о памяти
у которой напоминания являются её собственной сутью … элемент вызывает тебя главного агента и передает тебе сообщение которые ты
транслируешь». `remember` with `remind` keeps the phrase as always and adds an entry to the memory's own calendar (`data/cron.json`,
event `node-notice`, `lib/memory/reminder.mjs`); the core shows it under «Memory → Cron events». At that minute the memory's clock puts
the words into the node's main chat through the core's notice door — «⏰ Напоминание · Глубокая память», no model, no agent woken
(node step 636-8; the owner: «события крон должны приходить не затрагивая искусственный интеллект»). The date comes ready («YYYY-MM-DD HH:MM», local time): the agent that heard «через неделю» counts it; a wrong or past time
is refused and the phrase is not kept without its reminder. `POST /v1` reads «напомни мне через неделю …» as something to remember
and says that the time is set by an agent. The core's side: `npm run remember -- "<words>" --remind-at "<YYYY-MM-DD HH:MM>"`.

## What it cannot do (on a node, today)

- Links: web pages and YouTube videos are not read on the node (no AI browser element; the YouTube reading did not move) — every link
  gets `links-not-built-on-node`, the phrase is kept as usual.
- The graph cannot forget yet: the node's graph element deletes nothing, so a rolled-back thing may leave its graph document.
- The spaces split what the memory keeps; they are not a lock on the data layer (see «Spaces» above).
- Its files are private in the storage (node step 654-2): new ones go `visibility: private`, the ones kept before are marked once at the
  server's start (again at the next door call until done, no timer; the log line `[memory] 654-2: … marked private`), and the memory
  reads them with `?private=1`. No page of any element serves them.
- `depth: deep` and `extreme` are declared and not built; the answer always names the depth it reached.
- Routing a request to another element by its words is weak on a node: the registry offers only what each element `provides`.
- A reminder needs the memory and the core on at its minute: the computer off or the element stopped — the run is missed, and its
  calendar shows it.
- No stands of the former line (memory, vector, graph, object, link benches), no own Telegram bot, no own key screens: the node's core
  gives every element its terminal, agent and keys.

## How to extend

The logic lives once, in `lib/memory/` (verbs, parsing, reading, the stores) and `lib/memory/node.mjs` (where the node and its stores
are). A new verb is a new entry of `METHODS` in `lib/memory/contract.mjs` plus its function in `RUN` of `lib/memory/door.mjs`. Changing
the embedding model (the node's `embeddings` element) means re-counting every stored vector — the owner's decision; the vector element
sets a store of another model aside whole, and the thresholds of `said-vector.mjs`, `feedback-vector.mjs` and `fractera/objects.ts`
are measured again.

## The contract a replacement must keep

- `OWN-SERVICE-PROPS/` — the passport, the element's main door (`GET /api/own-service-props`); `NODE-CONTRACT.json` — what the node needs to install it.
- The port comes from the `PORT` environment variable.
- `GET /api/health` answers 200 without a session.
- Sign-in only through the node's auth element; stored data only through the node's data element.
- Public pages stay static.

A repository that does not keep this contract is refused; the node does not bend to it.

## Proven by

Node steps 596-2 … 596-5, 597-2, 597-3, 598-3 of the federal development layer (2026-10-26); their records stayed with that layer, which
the node no longer uses.

License: MIT.
