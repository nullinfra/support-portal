# 01 / How a conversation moves through the portal

**13 December 2026 · Phase 1 · standalone support-portal**  
Start with [the assessment](02-code-quality-audit.md) for priorities. All line references are relative to the standalone root unless marked reference. This folder has no Git revision available. File hashes in [the tracker](10-progress-tracker.md) identify the reviewed inputs.

## Browser ownership

```mermaid
flowchart TD
  Root[main.jsx route] --> App[App · committed view and active request]
  Root --> Dev[Developer · runs and token form]
  App --> Panel[PortalPanel · header and startup]
  Panel --> Shell[Shell keyed by conversation]
  Shell --> R[Resources · referenced and other reads]
  Shell --> W[Workspace · coach and case mode]
  Shell --> C[Chat · docking and resize]
  W --> F[Findings and sources]
  W --> Step[StepCard · ten controls]
  W --> Case[SentCard / EndCard / CaseView]
  C --> Conv[Conversation · text, log and chips]
  C --> Modal[AgentAssessment · ticket and plan]
  W -. window event .-> Modal
  Conv --> Send[App.send]
  Step --> Send
  Send --> App
  L[Layout store · mobile, view, hidden, intro] --> App
  Shell -. intro mirror .-> L
  classDef coupled fill:#ffe4ce,stroke:#bd5322,color:#482307
  class App,Send,L coupled
```

Orange marks shared responsibilities. App subscribes to layout, restores the persona preference from localStorage, guards loads with refs, and overlays pending text on the server view. Conversation owns unsent input. Shell owns width, minimized state, intro timers and arrival animation. Step controls own temporary values keyed by page sequence. Workspace owns case expansion. Chat opens the assessment via a global event. The server owns the transcript, active page, retained guide, evidence, submission and draft. A page and a retained guide can differ after a follow-up. Preserve that distinction.

## Process and dependencies

```mermaid
flowchart LR
  B[Browser · React 19] -->|same origin| H[server.ts · static files and API]
  V[Vite + Tailwind 4] --> Dist[frontend/dist] --> H
  H -->|view / reset / turn / runs| S[store.ts]
  S -->|pg| PG[(PostgreSQL 17)]
  S -->|local alternative| P[(PGlite)]
  H --> T[portal.ts · turn and visible]
  T --> D[draft.ts]
  T --> Demo[world.js + engineer-script.json]
  T --> M[model.ts · policy, provider, parsing, metrics]
  M --> Z[Zod 4]
  M --> A[react/agent.js]
  M --> C[context.js + prompts]
  A --> Client[deepseek.js · SSE]
  Client --> Fetch[fetch or simulation.ts]
  A --> Tool[tools.js · get_content]
  Tool --> O[okf-reader.js + js-yaml]
  O --> KB[(OKF v7 read only)]
  C --> Tool
  classDef hot fill:#ffe4ce,stroke:#bd5322,color:#482307
  class M,H hot
```

One Node process serves static files and API. The frontend build uses automatic JSX and a Tailwind plugin. Node runs TypeScript directly. The root build type-checks backend entries before bundling the browser. The Docker build prunes development dependencies. Compose publishes loopback port 4100 and waits for database health. PGlite is a local alternative selected when neither PGHOST nor DATABASE_URL is set. Importing store initializes the database and creates the table.

## Turn, evidence and persistence

```mermaid
sequenceDiagram
  participant U as App
  participant H as HTTP
  participant D as turns
  participant P as Portal
  participant A as ReAct
  participant K as OKF
  U->>H: GET view with persona and owner cookie
  H->>D: latest or insert fresh seq 0
  D-->>H: snapshot plus draft repair on read
  H-->>U: visible view including timed replies
  U->>H: POST turn with conversation, seq, requestId, action, text
  H->>D: latest for owner and persona
  H-->>U: NDJSON progress after preconditions pass
  H->>P: append user message in memory
  alt explicit submit from review or reply after send
    P->>P: update simulated case or record reply locally
  else agent turn
    P->>A: name and org, saved context, recent messages, question
    A->>K: preload index
    loop up to 15 model iterations including correction
      A->>A: assemble provider SSE and requested tool calls
      A->>K: zero or more ordered get_content reads
      A-->>U: read progress via HTTP
      A->>A: inspect candidate and optionally request one correction
    end
    A-->>P: validated reply, resources and metrics
    P->>P: merge draft and adapt page
  end
  H->>D: insert next snapshot after abort check
  D-->>H: inserted or conflict
  H-->>U: terminal view or streamed error
```

The diagram follows successful preconditions. A stale request stops at HTTP 409. Errors after headers use an error record. Failed validation prevents a save. Losing the connection during or after the insert leaves the client uncertain. Developer runs read the latest 100 rows having metrics across owners. Sent views poll every two seconds with a nominal one-minute window.

```mermaid
stateDiagram-v2
  [*] --> Draft: view creates seq 0
  Draft --> Draft: question or guidance
  Draft --> Review: review with description
  Review --> Draft: ordinary follow-up without review
  Review --> Review: refreshed review
  Review --> Sent: explicit submit
  Draft --> Resolved: success on guide
  Resolved --> Draft: further ordinary turn
  Sent --> Sent: record reply
```

Each save appends full JSONB plus optional metrics. The key is owner, persona, conversation and sequence. Request IDs are unique per owner. Latest uses creation time then sequence across that persona's conversations. Fresh starts leave old rows in place. Reset all deletes both personas for the owner before saving a new one. Engineer replies are derived at read time. Legacy draft repair runs in memory. There is no independent event replay or durable queue.

## Reference comparison

The Harness plugin's `src/state.js:1–14` folds durable tool results and engineer records. Its `src/index.js:41` matches case text across multiple fields. The standalone uses a validated final JSON reply and snapshots. No Harness import was found in the application modules or manifest. Relative plan links and inherited stylesheet comments do not create runtime dependencies. Against sibling `okf-react-agent/src`, context.js, deepseek.js and okf-reader.js matched byte for byte. agent.js and tools.js differed. Keep fixes local and use synthetic comparison fixtures.

The README describes the current pilot. IMPLEMENTATION-PLAN.md describes future queues, reconnect, integrations and explicit authorization. The Evolution document (20 pages, especially 7–17) supersedes the older VPN narrative in the Visual Guide (11 pages, 8). Desktop-Flows (17 pages) and the Desktop-Whiteboard data describe 17 frames with 128 entries and 64 image keys. [Coverage map](07-testing-strategy.md) uses their numbering. This inventory measures scope only.
