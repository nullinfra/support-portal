# 07 / Test strategy and developer workflow

**Inventory only.** There are 27 top-level Node test declarations across four suites and one Playwright script. No execution results are inferred. Reports in the plan, Evolution PDF and incident notes refer to earlier runs with different scope.

| Existing source | Strong evidence in assertions | Remaining question |
|---|---|---|
| tests/portal.test.mjs:3–221 | In-memory PGlite, owner and persona separation, v7, picker, VPN, training, configure, send, findings | HTTP conflicts, cookies, database contention and process restart |
| tests/draft.test.mjs:3–124 | Legacy repair, correction, quote and sent history | Later short-answer overwrite, partial old fields |
| tests/guidance.test.mjs:21–39 | Decision and guide schema failures | Correct structure with weak support |
| tests/recovery.test.mjs:3–76,94–197 | Global fetch mocked with SSE, tool list, correction and context | Fragmented streams, exhaustion, prompt drift and provider faults |
| tests/browser.mjs:1–173 | Mock flag check, DOM checks, desktop/mobile captures, send, engineer, reload, dashboard | Pixel comparisons, controlled time, all branches, interruption and multi-tab |

### T01 P1 / Service tests bypass the HTTP lifecycle

**Coverage risk · integration** · 2–4 days · low product risk  
tests/portal.test.mjs:3–13,47–74, tests/browser.mjs:6–32,132–153, backend/server.ts:89–159

**Current code** — `process.env.LOCAL_DB = "memory://"`. The service fixtures deliberately clear PGHOST and DATABASE_URL. Browser smoke exercises HTTP against a supplied server and asserts simulated mode but cannot establish a disposable database. Mock mode alone does not isolate storage.

**Recommendation** — After agreement, launch a separate Compose project with new volume, unoccupied port, mock provider, no real credentials and synthetic cookie jars. Test the shipped process and PostgreSQL plus the embedded adapter. This makes failure injection safe.

**Regression check** — Fail closed if target matches the running portal or an existing volume. Verify two owners, two tabs, first load, reset rollback, stale seq, repeated request and dropped response. Destroy only test-owned resources.

### T02 P2 / Screenshots lack comparison gates

**Coverage risk · visual** · 2–4 days · low risk  
tests/browser.mjs:20–55,78–105,132–148

**Current code** — `await page.waitForTimeout(1600)`. PNG writes and geometry assertions catch some failures. Uncompared screenshots and fixed waits can miss drift or capture intermediate states.

**Recommendation** — Pin browser, fonts, clock, timezone, viewport and test-only IDs. Wait on observable state. Save approved baselines and review actual, expected and diff per branch. Keep a separate real-motion trace.

**Regression check** — Deliberately perturb spacing in an isolated test page to confirm detection. Include focus rings, overlapping text, long translated content, mobile tabs and reduced motion.

### T03 P2 / Build does not check browser types

**Maintainability · type coverage** · 2–3 days · low risk  
tsconfig.json:1–13, package.json:4–29, backend/store.ts:30–52, backend/react/agent.js:17–22

**Current code** — `include: ["backend/*.ts"]`. Strict mode covers backend TS roots. Imported JS can contribute inferred types but checkJs is off. Browser JSX is bundled without a browser type program. Public page is Record<string, unknown> and JS callbacks use Function. Prettier is installed without a script. No project ESLint or CI configuration was found.

**Recommendation** — Add separate browser and shared no-emit checks, matching React declarations, focused JS annotations and lint for hooks and unused exports. Make formatting check-only for touched files. This detects drift without a mass rewrite.

**Regression check** — CI must reject an invalid discriminant, missing handler and malformed frame fixture. Verify standalone npm ci, type checks, production build and mock smoke from a clean copy.

## Proposed Phase 2 matrix

Use Desktop-Whiteboard.html data entries as branches and Desktop-Flows.pdf for order. Capture an indexed desktop image for each distinct reachable state per path and map all 128 entries to evidence, equivalent states or reviewed gaps. Do not equate example images with current production output.

| Frame | Synthetic evidence to capture |
|---|---|
| 00 Entry | Opening, four tiles, typing, centered-to-docked transition |
| 01 Question | Explain, guided answer, unsupported, follow-up, case offer |
| 02 Problem | Symptom, direct case, deciding check, gap, reassess, resolve or escalate |
| 03 Training | Course and exam, correction, no infrastructure, send |
| 04 Platform change | Target, date, zone, preferred schedule and review |
| 05 Investigation | Sources, stance, quotes, narrowing, withdrawal and reopen |
| 06 Selection | Single and multiple records, recent, search, empty, select by chip and card |
| 07 Fix | Warning, verify, success, failure, clarify, reopen and escalate |
| 08 Draft | Ticket and plan, edit, refreshed review, explicit consent only |
| 09 Sent | Timed replies, handoff, history, reload, start fresh |
| 10 Engineer | Hourly, range, offered time, accept, decline, composer |
| 11 Controls | Confirm, choice, multi, form, versions, text, unknown and chip equivalence |
| 12 Sources | Successful reads, missing, compatible, repair, rejected response with prior page |
| 13 Session | Startup failure, retry, resume, persona switch, fresh and owner reset |
| 14 Recovery | Stop, busy, stale, interrupted, retry, reload, ambiguous submit |
| 15 Layout | Hide, resize, keyboard resize, minimize, restore, document link and zoom |
| 16 Runs | Denied, empty, timing, unknown usage, correction and back |

Cross-index all 13 numbered rows in the current reference LIVE-RUNBOOK.md:25–37. The plan cites 12. Include row 13 platform correction explicitly. Treat automatic record suggestions in the reference as a point of comparison subject to the standalone identity rule. Repeat critical flows at 390×844, 1440×940 and adjacent breakpoint widths. Test default and reduced motion independently.

```mermaid
flowchart LR
  A[Clean install] --> B[Types, lint, formatting]
  B --> C[Node tests and offline SSE]
  C --> D[Production build]
  D --> E[Isolated PostgreSQL + HTTP]
  E --> F[Journey and pixel checks]
  F --> G[Review differences]
```

Record versions, lock hash, environment names without values, commit or source digest, command, status and elapsed time. Start from README commands npm ci, npm test, npm run build and npm run smoke in isolation. Record tsc separately. Collect synthetic JSON and NDJSON, provider messages with fictitious content, case revisions, database assertions, errors, compressed and raw bundle bytes, first progress and first actionable view, call/read counts, browser render cost and snapshot bytes. Report sample sizes and cold/warm distributions under identical loads. Separate mock overhead from live latency. Never infer live quality or price from mock timing. No paid runs without separate approval.
