# 04 / HTTP, services and storage

| Surface | Success | Failure or constraint |
|---|---|---|
| GET /api/view?persona=… | Latest visible snapshot or initial insert | A read can create state |
| POST /api/reset | New conversation, optionally clears owner | Only persona parsed, all must equal true to delete |
| POST /api/turn | Progress then validated view as NDJSON | Strict body, stale or busy 409, errors after headers inside stream |
| /api/runs | Bearer-protected aggregate JSON | Before owner handling, no explicit method guard |

Server lines 12–20 require UUIDs, a nonnegative sequence, a trimmed message of 1–8,000 characters and message or submit. Lines 98–110 require the exact JSON media type and cap decoded input at 40,000 JS string units. Keep these observed details in fixtures. Parameterized values and a single snapshot insert give useful protection against partial turn writes.

## Verified defects by source inspection

### B01 P1 / An unsuccessful reset can still erase history

**Defect · reset atomicity** · 1–2 days · medium risk  
backend/server.ts:115–121, backend/store.ts:6–21,81–99

**Current code** — `await query("DELETE FROM turns WHERE owner_id=$1", [owner])`. Delete and save commit independently. If the delete succeeds and insert fails, both personas are already gone although the user sees failure. The intentional scope of reset is correct.

**Recommendation** — Use one transaction on a checked-out pg client or PGlite transaction handle. Pass that handle to save, throw on false, roll back on failure. Keep the existing success payload. This makes reset all-or-nothing.

**Regression check** — In isolated databases force the insert to fail after delete, check both personas and a second owner unchanged. On success expect one fresh row for the target owner. Repeat on both drivers.

### B03 P2 / Script matching uses the wrong case fields

**Defect · simulated replies** · 1–2 days · high behavior risk  
backend/portal.ts:16–38, backend/engineer-script.json:2–10,33–45, reference harness-plugin/src/index.js:39–50

**Current code** — `JSON.stringify(d.fields) + " " + d.summary`. The script specifies attempts, unknowns and asks too. A nested-block mention only in asks is missed. Serialized property names also count, so preferred_schedule can match schedule even when its value is unknown. The first matching rule determines the visible reply.

**Recommendation** — After product approval compare values, summary, tried, unknowns and asks in a pure function. Decide how to preserve historical script selection first. This restores reference matching for new cases.

**Regression check** — Fix time before and after each reply. Test asks-only, attempts-only, configure with no schedule text, default, rule order and an old sent snapshot.

## Architecture risks

### B02 P1 / A retry cannot identify a committed turn

**Architecture · replay** · 3–5 days · high risk  
frontend/src/main.jsx:58–70,205–260, backend/server.ts:124–156, backend/store.ts:17–21,87–99

**Current code** — `requestId: crypto.randomUUID()`. Retry calls send again with a fresh ID. If seq 8 committed but its view was lost, retry still sends seq 7 and gets 409. Even the original ID has no lookup path. Unique keys protect the same sequence against double inserts. This is ambiguous recovery, not evidence of duplicate cases.

**Recommendation** — First expose the uncertainty in isolated tests. For approved recovery retain one ID per intent, compare owner, persona, conversation, expected sequence and payload before replay, and reconcile with latest without downgrading the view. A payload fingerprint needs an additive design decision. Keep consent tied to review.

**Regression check** — Drop response after commit, repeat before commit, change text under one ID, double-click Send and deliver an older reply after a later turn. Assert one case ID and no repeated paid work in the simulated counter.

### B04 P1 / Latest is inferred from timestamps

**Architecture · concurrency** · 3–5 days · high risk  
backend/server.ts:21,89–96,111–134,153–159, backend/store.ts:17–21,73–99

**Current code** — `ORDER BY created DESC,seq DESC LIMIT 1`. Two first loads with one existing cookie can each see no row and save distinct conversation IDs. A delayed response may show an immediately stale view. The process-local owner lock excludes GET and cannot serialize multiple instances. A prior turn finishing after a reset elsewhere can become latest again.

**Recommendation** — Start with deterministic race tests. For multiple writers use a short database operation to select or create the active conversation and compare its generation and sequence again at commit. A small head record is justified only if simpler serialized checks cannot meet the target. Never hold a transaction during inference.

**Regression check** — Barrier two GETs on one owner, reset during a delayed turn across two workers, race same-seq writes and different personas. Verify which view reload returns and retained history.

### B05 P2 / Snapshot reads assume today’s fields

**Architecture · durability** · 2–4 days · high compatibility risk  
backend/store.ts:30–53,73–79, backend/draft.ts:29–46, frontend/src/caseSummary.js:3–16

**Current code** — `query<{ snapshot: State }>`. The SQL generic supplies no runtime validation. restoreReport only fills a draft missing both description and error codes. A missing tried array, for example, can break a consumer. No evidence that this exists in saved data.

**Recommendation** — Inventory synthetic historical variants, decode an unversioned legacy form and derive a safe in-memory view without writes. Distinguish unsupported data from no row. Keep sent drafts immutable. This protects future upgrades.

**Regression check** — Golden current, partial, pre-fix, sent, missing-array and unknown-future fixtures. Assert no implicit fresh insert, no repair writes and no model calls.

### B06 P2 / Full snapshots grow with every turn

**Architecture · storage** · 1–2 days study · low risk  
backend/store.ts:17–21,73–99, backend/server.ts:70–75, frontend/src/main.jsx:37–50

**Current code** — `JSON.stringify(state)`. Every snapshot repeats the transcript. With two messages per turn, n turns store n(n+1) message occurrences before compression. The primary key orders conversation before seq and does not order by created. Runs also sort by time. Real query latency is unknown.

**Recommendation** — Measure JSONB bytes, sort plans, transport size and render duration first. Evaluate an owner/persona/created DESC/seq DESC index and partial recent-metrics index only if justified. Preserve complete history and avoid premature event sourcing.

**Regression check** — Compare plans and reads at 10, 100 and 1,000 synthetic turns, multiple fresh starts and tied timestamps. Verify latest and runs results unchanged.

### B07 P2 / The turn timer does not bound the database

**Architecture · failure handling** · 2–3 days · medium risk  
backend/server.ts:125–178, backend/store.ts:6–21, backend/model.ts:364–399

**Current code** — `signal.throwIfAborted()`. Latest runs before the 180-second timer. Save has no signal after the pre-check. A stalled pool can retain busy, and a late failure after commit can look retryable. Errors reduce to name/code or generic copy. Only successful model turns supply dashboard metrics.

**Recommendation** — Separate HTTP, service and storage outcomes internally. Configure pool acquisition and statement limits, drain on shutdown and record redacted phase, outcome and duration. Reconcile uncertain commits before retry. Preserve customer wording until approved.

**Regression check** — Delay acquisition, abort provider, pause insert, disconnect after commit and shut down mid-request. Verify busy release, no secret logs, matching stored sequence and no duplicate response.

## Smallest useful transaction

```ts
// Proposed pseudocode. Both operations use the same transaction executor.
await store.transaction(async tx => {
  if (all) await tx.deleteOwner(owner)
  if (!await tx.save(owner, freshState, requestId, null)) {
    throw new ResetConflict()
  }
})
```

```mermaid
flowchart LR
  A[Review at seq 7] --> B[Send once]
  B --> C[Commit seq 8]
  C --> D[Connection lost]
  D --> E[Retry with seq 7]
  E --> F[409]
  D --> G[Reload]
  G --> H[Sent view at seq 8]
```

Today reload is the way to inspect an uncertain submission. Keep transport refactoring separate from any new retry behavior.
