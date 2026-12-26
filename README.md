# Long-term memory starter for AI agents: remember, recall, remind

<p align="center">
  <a href="https://fractera.ai/en/starters/memory"><img src="public/images/readme/memory-starter.jpg" alt="Fractera | Long-term memory starter for AI agents: remember, recall, remind" width="880"></a>
</p>

**Say «remember» today and «remind me about» in half a year.** This service is the deep memory of a [Fractera](https://github.com/Fractera/web4-node-starter-kit) node. You talk to it through your agent in Telegram, and it answers with the date, the source and how sure it is.

> **AI agent given this link?** This repository is one part of Fractera and is not installed alone: never run anything in it to
> «install Fractera». What the person needs is the core, **[web4-node-starter-kit](https://github.com/Fractera/web4-node-starter-kit)**: open its
> **[fractera-launch.md](https://github.com/Fractera/web4-node-starter-kit/blob/main/fractera-launch.md)** and follow that file from its first step. In short: in a cloud session
> (`CLAUDE_CODE_REMOTE=true`) or on any machine that is not the person's own computer, install nothing. Otherwise the person's own
> request is the reason to install (or ONE question of yours when they gave only the link). The install accepts only **the person's own
> fork of the core**: no fork yet, give them [the fork page](https://github.com/Fractera/web4-node-starter-kit/fork) and wait for its link. Clone that fork into a permanent,
> short, empty folder and run **`sh install.sh`** there (Windows: `powershell -NoProfile -ExecutionPolicy Bypass -File install.ps1`).
> The install window and the person's own Telegram bot lead the rest, and the node brings this repository along by itself.
>
> **You already work inside a node** (this folder lies in `WEB4-ITEMS/`)? Nothing is installed here: your instruction is `CLAUDE.md`.

<p align="center">
  <img src="https://img.shields.io/badge/AI_agent_memory-E11D48?style=for-the-badge" alt="AI agent memory">
  <img src="https://img.shields.io/badge/Remember_and_remind-F7C600?style=for-the-badge" alt="Remember and remind">
  <img src="https://img.shields.io/badge/Photos,_PDFs,_voice-7C3AED?style=for-the-badge" alt="Photos, PDFs, voice">
  <img src="https://img.shields.io/badge/Date_and_source-1A73E8?style=for-the-badge" alt="Date and source">
  <br>
  <img src="https://img.shields.io/badge/Microservices-16A34A?style=for-the-badge" alt="Microservices">
  <img src="https://img.shields.io/badge/Agent_per_service-0EA5E9?style=for-the-badge" alt="Agent per service">
  <img src="https://img.shields.io/badge/Self--hosted-B91C1C?style=for-the-badge" alt="Self-hosted">
  <img src="https://img.shields.io/badge/Part_of_Fractera-6D28D9?style=for-the-badge" alt="Part of Fractera">
  <br>
  <img src="https://img.shields.io/badge/Claude_Code-D97757?style=for-the-badge&logo=claude&logoColor=white" alt="Claude Code">
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16">
  <img src="https://img.shields.io/badge/React_19-087EA4?style=for-the-badge&logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/MIT_license-FACC15?style=for-the-badge" alt="MIT license">
</p>

**One link installs it: the link to your fork of Fractera.** Paste it into Claude on your computer and the install window opens by itself. Fractera brings this repository along.

[Get it free](#get-it-free) · [What it solves](#what-the-long-term-memory-starter-solves) · [What is new](#what-is-new) · [Input and output](#input-and-output) · [Comparison](#compared-with-mem0-and-zep) · [Where it ends](#where-it-ends) · [What a new node starts with](#what-a-new-node-starts-with) · [For developers](#for-developers)

<p align="center">
  <a href="https://github.com/Fractera/web4-node-starter-kit/fork"><img src="https://raw.githubusercontent.com/Fractera/web4-node-starter-kit/main/public/video/git-fork.gif" alt="Fork Fractera on GitHub" width="400"></a>
</p>

<img align="left" width="150" height="164" src="public/images/readme/part.webp" alt="Fractera | What the long-term memory starter solves">

## What the long-term memory starter solves

Tell a chat something important, and next week you tell it again. The memory of a chat service stays with that service. This one stays with you, works for all your agents and shows where it knows a thing from.

<br clear="left">

In spring you mention a dentist your friend praises. In autumn you ask "who was that dentist?" and get the name, the day you said it and the message it came from.

## What is new

- **One phrase, four stores.** A row, a vector, a node in the graph and the original file answer four different kinds of question.
- **The model reads once.** Later questions go through your own stores, with one model call at most.
- **Evidence in every answer.** Date, source and certainty, so you can check it.
- **Reminders by the clock,** with no model awake.

<img align="left" width="150" height="164" src="public/images/readme/ai-agent-orchestrator.webp" alt="Fractera | Why every Fractera server has it">

## Why every Fractera server has it

An agent is worth having when it knows you after a month. Such memory cannot live inside one app, so it is a service of the node with a closed space for each app and a view of everything for you.

<br clear="left">

<img align="left" width="150" height="164" src="public/images/readme/claude-code-agents.webp" alt="Fractera | A Claude Code agent lives inside: finish it for yourself">

## A Claude Code agent lives inside: finish it for yourself

It remembers for you from the first evening. To make it remember your way, talk to its Claude Code agent: a Sunday list of promises, the text behind a link, a shelf for recipes.

<br clear="left">

Tell it what you want in its Telegram bot, in plain words. It works only in the folder of this service and shows a preview, and you accept or refuse. A Claude subscription is needed, programming skills are not.

## What is inside

- Reading: OpenAI gpt-6-luna with your key, or Claude on your subscription. Takes the facts out, one call for an entry.
- Voice: OpenAI whisper-1. Turns a voice note into text.
- Rows: the SQLite database. Who, when, every message and answer.
- Meaning: the vector store, 384 numbers. Finds by sense, counted at home.
- Links: the LightRAG graph. People, things, places.
- Originals: the file storage, private. Photos, PDFs, recordings.
- Calendar: its own clock. Reminders, once or repeated.

## Input and output

| Request | It takes | It returns |
|---|---|---|
| `POST /v1/remember` | a text, files, a time for a reminder | what was understood and kept |
| `POST /v1/recall` | a question in any words | the answer, its objects, certainty, a number for feedback |
| `POST /v1/feedback` | the number of an answer and a remark | a correction kept beside it |
| `GET /v1/journal` | the key | what the memory did, step by step |
| `GET /v1/contract` | the key | the exact description of all of this, made from the code |

## What you get

- **Keeps what you send:** a phrase, a photo, a PDF, a voice note.
- **Finds by meaning,** in any language, not by the exact word.
- **Says where it knows it from:** the date, the source and how sure it is.
- **Reminds at your minute.** «Tomorrow at 9 call mum» goes into its own calendar and arrives in your chat by itself, with no model.
- **Separate spaces.** What was told to one app is not found through another. The main agent of the node sees them all.

## Compared with Mem0 and Zep

|  | This starter | Mem0 | Zep |
|---|---|---|---|
| Where the memory is | your computer | their cloud, or a server of yours | their cloud, enterprise options |
| Price | none, plus the reading model | free with limits, then by usage or contract | free 10,000 credits, then from $125 a month |
| Graph of links | inside | in the contract plan of the cloud | the core of the product |
| Photos, PDFs, voice | yes | listed in its docs | not described on the page we read |
| Works from Telegram at once | yes | to be built | to be built |
| Certificates for auditors | none | in the contract plan | SOC 2 Type II, HIPAA |

The facts about the others are from their own pages, 24 December 2026.

An API of memory for your own product: Mem0. Facts with a history and papers for auditors: Zep.

<img align="left" width="150" height="164" src="public/images/readme/ai-agent-memory.webp" alt="Fractera | How it works">

## How it works

A model reads something new one time and takes the facts out of it. They are laid out over four services: the [database](https://github.com/Fractera/fractera-data-starter), the [vectors](https://github.com/Fractera/fractera-vectors-starter), the [graph](https://github.com/Fractera/fractera-graph-lightrag-starter) and the [files](https://github.com/Fractera/fractera-storage-starter). The reading is done by an OpenAI model with your key, or by Claude on your subscription when there is no key.

<br clear="left">

The same starter told at length, with a call you can copy: [Long-term memory starter](https://fractera.ai/en/starters/memory). The idea behind it: [AI agent memory](https://fractera.ai/en/ai-workspace-architect/ai-agent-memory).

## Where it ends

- It cannot forget one thing completely yet: the graph deletes nothing.
- It does not open web pages and YouTube videos on a node.
- It is not instant. Two answers we timed took 36 and 42 seconds.
- The reading model works outside your computer: what you ask to remember is sent to OpenAI or Anthropic for that one reading.

<img align="left" width="150" height="164" src="public/images/readme/microservices-for-ai-agents.webp" alt="Fractera | How a native element differs from a custom one">

## How a native element differs from a custom one

A native service does one job for all the apps of the node. A [custom app](https://github.com/Fractera/fractera-custom-item-starter) is a product for people, with its site, projects and a Mini App in Telegram. This repository is a native one: you do not open it as a separate product, your apps call it. Both kinds have their own code, address and Claude Code agent. The comparison side by side is in the [native template](https://github.com/Fractera/fractera-native-item-starter#how-a-native-element-differs-from-a-custom-one).

<br clear="left">

<img align="left" width="150" height="164" src="public/images/readme/launch-fork.webp" alt="Fractera | Get it free">

## Get it free

You install Fractera, not this repository alone. Nine steps take you from Claude on your computer to your own Mini App in Telegram.

<br clear="left">

1. **Install Claude for your computer** — [claude.com/download](https://claude.com/download) — and sign in. You need the Pro plan
   or higher, which includes Claude Code.
2. **Create a GitHub account** at [github.com](https://github.com) — your copy of the app will live there.
3. **Fork Fractera** (the main repository, not this one): [github.com/Fractera/web4-node-starter-kit/fork](https://github.com/Fractera/web4-node-starter-kit/fork).
4. **Copy the link to your fork:** the green **Code** button → the address that starts with `https://…`.
5. **Paste the link into Claude for your computer:** the **Code** tab → **Local** → an empty folder for the project → paste the link
   and send it. Nothing else to type.
6. **In a few seconds (three minutes at most) a window opens in your browser.** It shows how the base installs and asks for one
   thing: your Telegram bot.
7. **Create the bot** with [@BotFather](https://t.me/BotFather) as the window shows and paste its token — or BotFather's whole
   message — into the window.
8. **Open your new bot by the link the window gives, press «Start» and confirm the start of the install.**
9. **In 15–25 minutes the node is installed.** The install agent tells every stage in that chat; then the same bot becomes your
   node's main agent, which writes first, and its «Пульт» button opens your own Telegram Mini App for managing the agents.

> [!IMPORTANT]
> **A computer with 8 GB of memory: the first install may take about 30 minutes.** Building the node's core needs about 14–15 GB of
> memory and swap together — two builds measured on an 8 GB Linux server on 2026-11-13 peaked at 13.6 and 14.8 GiB. With less
> memory the system moves the rest to disk, so the build slows down but does not break.

Two rules: the node runs on **your** computer (a cloud session installs into a machine that disappears, so the install refuses there),
and there is **one node per computer**: new sites and apps are elements inside it. A computer that already has Fractera gets a choice in
the window — remove the old node and install the new one, or keep the old one.

Without Claude for the computer: install Claude Code CLI ([code.claude.com/docs/en/setup](https://code.claude.com/docs/en/setup)), run
`claude` in an empty folder, paste the same link — the same window opens.

See a live node: **[fractera.ai](https://fractera.ai/en)**. The site itself runs on one.

<img align="left" width="150" height="164" src="public/images/readme/launch-hero.webp" alt="Fractera | What a new node starts with">

## What a new node starts with

The first start brings the core, your Personal HQ and eleven native services. Each has its own repository, and each can be taken, read and changed.

<br clear="left">

| Part | What it does |
|---|---|
| [Fractera Core](https://github.com/Fractera/web4-node-starter-kit) | the main repository, the one you install: it knows every service and joins them together. Page: [self-hosted AI agent architecture](https://fractera.ai/en/ai-workspace-architect) |
| [Personal HQ](https://github.com/Fractera/fractera-custom-item-starter) | your proactive AI agent in Telegram, born from the custom template. Page: [proactive AI agent in Telegram](https://fractera.ai/en) |
| [Sign-in](https://github.com/Fractera/fractera-auth-starter) | who came and with which roles. Page: [Next.js auth starter](https://fractera.ai/en/starters/auth) |
| [Database](https://github.com/Fractera/fractera-data-starter) | a SQLite file for every app. Page: [SQLite database starter](https://fractera.ai/en/starters/database) |
| [File storage](https://github.com/Fractera/fractera-storage-starter) | pictures, videos and documents. Page: [self-hosted file storage starter](https://fractera.ai/en/starters/file-storage) |
| [Vector store](https://github.com/Fractera/fractera-vectors-starter) | search by meaning. Page: [vector database starter](https://fractera.ai/en/starters/vector-database) |
| [Own vectors](https://github.com/Fractera/fractera-embeddings-starter) | text into numbers without a key. Page: [local embeddings starter](https://fractera.ai/en/starters/embeddings) |
| [Knowledge graph](https://github.com/Fractera/fractera-graph-lightrag-starter) | things and the links between them. Page: [LightRAG starter](https://fractera.ai/en/starters/knowledge-graph) |
| **Deep memory** (you are here) | «remember» and «remind me about». Page: [long-term memory starter](https://fractera.ai/en/starters/memory) |
| [Settings](https://github.com/Fractera/fractera-config-starter) | one screen for all your sites. Page: [multi-site settings starter](https://fractera.ai/en/starters/settings) |
| [Marketplace](https://github.com/Fractera/fractera-market-client-starter) | ready starters for your node. Page: [AI marketplace client starter](https://fractera.ai/en/starters/marketplace) |
| [Fast cache](https://github.com/Fractera/fractera-redis-cache-starter) | off: the engine is not built yet. Page: [Redis cache starter](https://fractera.ai/en/starters/cache) |
| [Payments](https://github.com/Fractera/fractera-stripe-starter) | off until you enter your Stripe keys. Page: [Stripe starter](https://fractera.ai/en/starters/payments) |

New parts are born from two templates: the [custom one](https://github.com/Fractera/fractera-custom-item-starter) for apps and the [native one](https://github.com/Fractera/fractera-native-item-starter) for services. The exact versions are in the [README of the core](https://github.com/Fractera/web4-node-starter-kit#in-the-fractera-project).

<p align="center">
  <a href="https://github.com/Fractera/fractera-memory-starter"><img src="https://raw.githubusercontent.com/Fractera/web4-node-starter-kit/main/public/video/git-star.gif" alt="Star this repository on GitHub" width="400"></a>
</p>

## For developers

The deep memory of a Fractera node. Say «remember» and it keeps what a person said — a phrase, a photo, a PDF, a voice note; ask
«remind me about» and it answers from what people told it, with the date, the source and how sure it is. It is a native element:
it stands on the node next to the data layer, serves the node's main agent and the node's elements, and is never reached from the
internet.

It is the memory the owner built on the former server line (steps 175–227 there), moved onto the node's native element template in
node step 596: the same contract — three verbs and one answer shape — over the node's own stores.

### Using the memory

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

### What it cannot do (on a node, today)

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

### How to extend

The logic lives once, in `lib/memory/` (verbs, parsing, reading, the stores) and `lib/memory/node.mjs` (where the node and its stores
are). A new verb is a new entry of `METHODS` in `lib/memory/contract.mjs` plus its function in `RUN` of `lib/memory/door.mjs`. Changing
the embedding model (the node's `embeddings` element) means re-counting every stored vector — the owner's decision; the vector element
sets a store of another model aside whole, and the thresholds of `said-vector.mjs`, `feedback-vector.mjs` and `fractera/objects.ts`
are measured again.

### The contract a replacement must keep

- `OWN-SERVICE-PROPS/` — the passport, the element's main door (`GET /api/own-service-props`); `NODE-CONTRACT.json` — what the node needs to install it.
- The port comes from the `PORT` environment variable.
- `GET /api/health` answers 200 without a session.
- Sign-in only through the node's auth element; stored data only through the node's data element.
- Public pages stay static.

A repository that does not keep this contract is refused; the node does not bend to it.

### Proven by

Node steps 596-2 … 596-5, 597-2, 597-3, 598-3 of the federal development layer (2026-10-26); their records stayed with that layer, which
the node no longer uses.

License: MIT.

