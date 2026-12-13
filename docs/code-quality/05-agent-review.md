# 05 / Agent, evidence and case preparation

**Preserve the division of responsibility.** The model chooses documentation, follow-up, hypothesis, guidance and draft suggestions. The application enforces usable JSON, path membership, persona scope, recorded attempts and explicit send. A text message saying “Send the case.” still takes the message path. Review needs a description and the actual submit branch verifies both draft and page before creating a simulated ID.

```mermaid
flowchart TD
  I[Index + system + v7 + portal + saved context] --> Q[Latest 24 messages and new question]
  Q --> L[DeepSeek SSE or simulated fetch]
  L --> T{Tool calls?}
  T -->|yes| G[get_content in order]
  G --> E[Record valid file reads and progress]
  E --> L
  T -->|no| V[JSON, page decision, paths and quotes]
  V -->|first invalid or researched chat only| C[One review request with eligible paths]
  C --> L
  V -->|valid| M[Merge draft and project UI]
  V -->|invalid after review| X[No save]
  L -->|budget exhausted or error| X
```

The 15 iterations include repair. A first candidate on the last iteration may leave no room to repair. Tool calls in an iteration run in order. The reader and tool confine paths, resolve links and sections, filter platform content and truncate long bodies. Unavailable sections do not create new eligible evidence. Saved documents are metadata. A previously eligible path can remain eligible even if a later read fails. Quote checking considers historic user messages beyond the 24 sent to the model.

## Verified defects by source inspection

### A01 P1 / A confirmed description can become an inference without a correction

**Defect · customer evidence** · 1–2 days · high behavior risk  
backend/draft.ts:81–116, prompts/portal.md:31–37

**Current code** — `f.description = text.includes(patch.description) ? reported(…) : inferred(…)`. With a confirmed “Publish fails”, a later “Yes” and a model description “Deployment failed”, the replacement branch runs. It checks equality with the new text and excludes some control replies but does not require evidence of a correction. That changes the reviewed report.

**Recommendation** — Preserve confirmed wording unless the customer supplies a correction. Keep paraphrase in the existing summary. Agree how to recognize genuine corrections, including short ones, before changing merge policy. This keeps reported and inferred facts distinct.

**Regression check** — Test the example, explicit correction, selection, guide feedback, multi-turn paraphrase, reload and sent case. Assert value, source and status together.

### A02 P2 / Partial cache usage can overstate estimated cost

**Defect · cost estimate** · 0.5–1 day · low risk  
backend/react/deepseek.js:17–27, backend/model.ts:247–262, frontend/src/Developer.jsx:59–68

**Current code** — `u.prompt_cache_miss_tokens ?? u.prompt_tokens`. If total input is 100 with 60 cached tokens and no miss count, the formula charges 60 hits plus 100 misses. The parser accepts cached_tokens without misses. This concerns the dashboard estimate only. Actual provider frequency is unknown.

**Recommendation** — When totals include hits, derive 40 misses. Validate finite nonnegative counts and configured prices. If usage semantics are uncertain show the existing unavailable state. This avoids misleading comparisons.

**Regression check** — Fixture complete usage, cached-only details, missing total, impossible hit counts, zero prices and mixed calls. Assert the displayed aggregate.

## Architecture risks

### A03 P1 / A valid response can skip investigation

**Architecture · evidence** · 2–4 days evaluation · high policy risk  
backend/model.ts:47–77,127–161,243–245,326–345, prompts/portal.md:6–20

**Current code** — `{answer:"Which runtime?",page:{kind:"text",title:"Which runtime?"},sources:[]}`. This candidate can pass with no reads, even on a technical report. A plain answer can also contain unsupported advice. Mandatory cites apply to guidance steps, diagnostics and causes. Path membership and substring quotes cannot establish applicability, entailment or certainty.

**Recommendation** — Start with an offline rubric that distinguishes technical questions, greetings, direct case intake and known gaps. Track current reads separately from inherited paths. Evaluate correction prompts for missing support only after approval. Keep the agent responsible for relevance. Avoid keyword routers or mandatory reads on every turn.

**Regression check** — Replay no-read technical and nontechnical pairs, unrelated valid sources, old paths, an unsupported diagnosis, fragment, wrong platform, false quote and a documented gap. Require tentative findings and a supported actionable step.

### A04 P1 / Free-text platform corrections can leave contradictory context

**Architecture · correction** · 3–5 days · high risk  
backend/portal.ts:89–132, backend/react/context.js:50–59, backend/model.ts:326–337, frontend/src/Assessment.jsx:11–18

**Current code** — `/^(O11|ODC)$/i.test(text)`. Only exact tokens or recognized selection change state.platform. After O11, “Actually it’s ODC” retains O11 in the confirmed prompt and eligibility filter. Prior guidance may persist. Even an exact switch passes the old non-picker previousPage and retains historical resources.

**Recommendation** — Characterize the reference runbook row 13. Evaluate an agent-proposed correction tied to customer evidence and deterministic conflict handling. Separate historical reads from active guidance. Avoid guessing from mentions of both platforms. This requires agreement on confirmation and withdrawal behavior.

**Regression check** — Exact answers, natural correction in multiple languages, comparison question, selected infrastructure conflict and reload. Verify prompt, citations, assessment and retained history together.

### A05 P2 / End of stream can look like completion

**Architecture · provider streaming** · 1–2 days · medium compatibility risk  
backend/react/deepseek.js:76–82,110–144, backend/react/agent.js:79–108

**Current code** — `result.ok = result.error === null`. Malformed events are collected and DONE and finish_reason are recorded, but a clean EOF can still yield ok without completion. A syntactically valid partial candidate can proceed to validation. A broken transport that throws is handled separately.

**Recommendation** — Document actual provider endings with synthetic streams. Classify incomplete, malformed and complete events in the adapter. Require an agreed completion signal before publishing. Retain the single review limit and avoid automatic paid retries.

**Regression check** — Chunked UTF-8, malformed event between valid frames, truncated calls, EOF after valid JSON, usage-only tail, cancellation and fixture streams without finish_reason.

### A06 P2 / Step count alone does not bound context

**Architecture · resource use** · 1–3 days study · low risk  
backend/model.ts:189–235,364–390, backend/react/agent.js:42–51,108–138, backend/react/okf-reader.js:135,289–307

**Current code** — `messages: structuredClone(messages)`. The 24-message window excludes the saved draft, all path metadata, previous page and accumulating tool outputs. Per-page body limit is 60,000 characters. Multiple calls fit one iteration. Synchronous prompt and file reads can delay other requests. No measured bottleneck yet.

**Recommendation** — Measure prefix bytes, tool text, repeated opens, call count, review rate, usage and time to first useful step. Evaluate caching static prompt inputs keyed by bundle revision and platform while preserving exact output. Discuss any caps or truncation separately.

**Regression check** — Long history, large sections, repeated opens, parallel synthetic sessions and corrected answers. Compare prompt bytes, paths, response and cost fixtures. Invalidate cache on bundle change.

### A07 P2 / One function combines policy, metrics and transport

**Maintainability · provider** · 2–3 days · medium risk  
backend/model.ts:203–414, backend/simulation.ts:11–20,124–158, backend/react/agent.js:89–96

**Current code** — `messages[0].content.split("Current authorized demo context: ")`. The scripted provider parses prose and treats user-role correction instructions as customer messages. A prompt edit can break mock behavior. inspect and validate separately parse JSON and the page list repeats for diagnostics.

**Recommendation** — Keep the existing injected client and tool. Extract candidate inspection and usage calculation as pure functions. Pass typed simulated context outside prompt text to mock-only code while retaining serialized provider fixtures. Keep correction turns recognizable to the mock.

**Regression check** — Replay a repair after a VPN question and a malformed candidate. Compare exact prompt, tool ordering, corrections and public output. Assert live path has no scenario conditions.

## History and autonomy

- **BUG-001** introduced short chat, explicit null decisions, cited steps and one applicability review. tests/guidance.test.mjs:21–39 and recovery.test.mjs:76–135 cover examples. The second candidate still requires judgment.
- **BUG-002** added customer report capture and narrow read-time recovery. tests/draft.test.mjs:13–124 covers older records and attempts. A01 describes a distinct later-turn path.
- **BUG-003** documents an earlier local VPN sequence (docs/bugs/BUG-003-vpn.md:3–7). Current live routing delegates to converse. Hourly VPN, IKE, error examples and training branches belong to simulation.ts. The engineer script is a separate post-send simulation. Preserve this isolation. The correction lists eligible paths and canonicalizes missing leading slashes. See tests/recovery.test.mjs:136–197.
- Entry text, success and failure phrases, exact platform and OS-code extraction are deterministic conventions. They can couple language to state but do not encode a live troubleshooting procedure. Keep the single-tool walk, no automatic infrastructure inference from documentation and no inferred consent.
