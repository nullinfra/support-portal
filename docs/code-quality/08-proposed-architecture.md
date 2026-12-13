# 08 / Proposed architecture

Keep a single Node application, one browser build and one database. Grow modules only when moving an existing responsibility. Names below are suggestions. Every move is contingent on the baseline and approval.

```mermaid
flowchart TD
  UI[Shell and existing JSX / TSX panes] --> Hook[useConversation · load, send, cancel]
  Hook --> API[portalApi · HTTP and NDJSON]
  API -->|same endpoints| H[server · route and stream]
  H --> P[portal · authorize state transition]
  P --> S[store · latest, append, atomic reset]
  P --> Draft[draft · evidence merge]
  P --> Model[model · assemble one turn]
  Model --> Check[reply inspection and metrics]
  Model --> Loop[existing ReAct loop]
  Loop --> Tool[get_content / OKF v7]
  Loop --> Provider[DeepSeek adapter or mock]
  P --> Visible[visible · UI mapping and simulated replies]
  API -. uses .-> Shared[shared · wire types and decoders]
  H -. uses .-> Shared
  Visible -. uses .-> Shared
  S --> DB[(existing JSONB)]
  Tests[synthetic fixtures] -. exercise .-> API
  Tests -. exercise .-> H
  Tests -. exercise .-> Model
```

## Candidate layout

```text
shared/
  wire.ts                 request, stream record, visible page and run types
  actions.ts              exact entry and outcome phrases if shared
frontend/src/
  main.jsx                bootstrap and route choice
  api/portalApi.ts        fetch, decode, preserve errors
  useConversation.ts      request lifecycle and polling
  Conversation.tsx        log, chips, recovery and composer
  Portal.jsx Chat.jsx Workspace.jsx Resources.jsx Assessment.jsx
  StepCard.tsx            exhaustive dispatch and keyed controls
  caseSummary.ts          pure derived labels and statuses
backend/
  server.ts               HTTP, cookie, origin, static files and stream
  portal.ts               turn and consent policy
  visible.ts              visible page, picker and timed case responses
  store.ts                SQL and transaction ownership
  snapshot.ts             legacy-aware read adapter
  draft.ts                report, evidence, attempt and review transitions
  model.ts                model configuration and conversation assembly
  reply.ts                private model schema and evidence inspection
  usage.ts                timing and cost projection
  react/                  agent, context, provider, reader and sole tool
  simulation.ts           scripted mock only
tests/
  fixtures/               synthetic old snapshots, replies, SSE and NDJSON
  http/                   real process and isolated database
  browser/                handoff IDs, interactions and visual expectations
  *.test.mjs              retain existing Node discovery
```

## Use separate types for separate stages

| Stage | Owner | Rule |
|---|---|---|
| Incoming command | Shared declaration, server validates | Preserve strict request, text limits, owner from cookie |
| Candidate reply | Backend only | Zod, page decision, compatible evidence, quotes and one review |
| Saved snapshot | Store | Read older records additively. Never repair sent data on disk |
| Public view | Server projection and shared type | Add sequence, mapped options, permitted picker rows and computed replies |
| Stream | API client and server | Progress, view or error using the existing keys |
| UI only | React | Local draft input, selected tab, focus, sizes and animations |

For example, model choices are strings. The public page contains label objects. Sharing one candidate interface with JSX would erase that distinction. Keep Zod in the backend for model parsing. Start with type-only browser imports and measure any bundle change before shipping runtime schemas. Validate untrusted public data with compatibility fixtures before enforcing new rejection paths.

```ts
// Today in store.ts
type CurrentPage = Record<string, unknown> | null

// Proposed excerpt from the public view. Complete all ten kinds first.
type ChoiceView = {
  kind: "choice" | "multi"
  title: string
  seq: number
  answered: null
  options: { label: string }[]
}
type TurnRecord =
  | { progress: string }
  | { error: string }
  | { view: PortalView }
```

```ts
// Today the UI and transport share a loop in send.
// Proposed call site. Preserve frame order and the existing EOF rule.
for await (const frame of decodeTurn(response.body)) {
  if ("error" in frame) throw Error(frame.error)
  if ("progress" in frame) setProgress(frame.progress)
  if ("view" in frame) receiveView(frame.view)
}
```

Add shared sources to both Docker build and runtime stages when runtime imports require them. Keep browser code free of server environment reads, pg and filesystem imports. Maintain Node-compatible type stripping and Vite automatic JSX. Extend npm test discovery explicitly for nested tests.

## What stays fixed

Preserve all copy, layout, responsive behavior, tokens, animation timing, focus, navigation, workspace cue, chip payloads and customer journeys. Keep API paths, statuses, frame fields, persisted history, persona separation and consent. Preserve the agent's personality, prompt order, retrieval decisions, read-only v7 and get_content alone. Only name and organization form the initial identity. Demo information requires explicit interaction. Require investigation before technical questions, supported advice, tentative hypotheses, progressive drafts and affirmative Send. Fixes that alter those observable paths, including stricter validation, need a separate decision.
