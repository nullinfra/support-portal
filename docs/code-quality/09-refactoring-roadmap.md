# 09 / Incremental roadmap

These are proposed work packages. Only Phase 1 is in scope. Estimates are engineering time for one contributor, exclude approval delays and overlap with individual findings. A product fix is always a separate change from a mechanical extraction.

```mermaid
flowchart LR
  A[Discuss] --> B[Isolated baseline]
  B --> C[Types]
  C --> D[Browser]
  C --> E[Agent checks]
  B --> F[Reset and legacy]
  D --> G[Recovery]
  F --> G
  E --> H[Individual decisions]
  B --> I[Measurements]
  G --> J[Deployment review]
  H --> J
```

## 0 / Agree scope

Decide which historical and ambiguous behaviors to freeze. Addresses All findings and especially A01, A04, B03.

- **Scope** — docs/code-quality/.
- **Depends on** — Audit discussion.
- **Risk and effort** — Low · 0.5 day.
- **Acceptance and regression** — Record accepted cases and exceptions, review desktop map.
- **Rollback** — Revise decisions only.

## 1 / Phase 2 baseline

Repeatable failures and parity evidence. Addresses T01, T02, B01–05, A01–05.

- **Scope** — tests/, isolated Compose overlay and artifacts.
- **Depends on** — User agreement on audit.
- **Risk and effort** — Low · 5–9 days.
- **Acceptance and regression** — Collect every item in 07, deliberate failing controls, two owners, PostgreSQL and PGlite.
- **Rollback** — Remove only disposable test project and retire unapproved captures.

## 2 / Static checks and wire types

Detect drift while retaining JSX. Addresses T03, F03, B05.

- **Scope** — package files, tsconfig*, shared/, Dockerfile, frontend/src/data and caseSummary.
- **Depends on** — Baseline and Phase 3 approval.
- **Risk and effort** — Low · 2–3 days.
- **Acceptance and regression** — Type-negative fixtures fail, production build works independently, identical payloads and pixels.
- **Rollback** — Revert type/config change and lockfile together.

## 3 / Isolate browser transport

Test stream and action serialization independently. Addresses F01–03.

- **Scope** — main.jsx, api/, useConversation, StepCard, Developer.
- **Depends on** — 2.
- **Risk and effort** — Medium · 3–5 days.
- **Acceptance and regression** — Fragmentation, Stop, retry, polling, IME, all chips, transition and viewport parity.
- **Rollback** — Reconnect original send and serializers as one change.

## 4 / Extract model checks

Separate provider fixtures from policy. Addresses A02, A03, A05, A07.

- **Scope** — model.ts, reply.ts, usage.ts, simulation.ts, react/deepseek.js.
- **Depends on** — 1 and 2.
- **Risk and effort** — Medium · 2–4 days.
- **Acceptance and regression** — Identical prompt bytes, final JSON, reads, review count, errors and cost before any approved fix.
- **Rollback** — Restore original adapter and rerun offline fixtures.

## 5 / Atomic reset and safe legacy reads

Avoid partial reset and accidental history replacement. Addresses B01, B05, B07.

- **Scope** — store.ts, snapshot.ts, server.ts.
- **Depends on** — 1 and explicit failure-policy approval, can precede 3.
- **Risk and effort** — Medium · 3–5 days.
- **Acceptance and regression** — Forced failure leaves both personas intact on both drivers, all legacy views equal, no automatic rewrite.
- **Rollback** — Revert transaction adapter, preserve rows, verify with synthetic copy.

## 6 / Decide recovery across writers

One committed intent and unambiguous recovery. Addresses B02, B04, B07, F02.

- **Scope** — server.ts, store.ts, portalApi, hook, optional additive SQL.
- **Depends on** — 3 and 5, agreed retry semantics.
- **Risk and effort** — High · 4–8 days.
- **Acceptance and regression** — Concurrent start, stale revision, reset race and lost submit responses never duplicate or resurrect a case.
- **Rollback** — Drain writers, reconcile uncertain requests, retain compatible additive records and revert both ends.

## 7 / Resolve individual product defects and policy questions

Protect evidence, navigation and historical behavior. Addresses A01–05, B03, S03, F04.

- **Scope** — draft.ts, portal.ts, prompts/, reply.ts, Assessment.jsx.
- **Depends on** — One approval per observable change after fixtures.
- **Risk and effort** — High · 1–5 days each.
- **Acceptance and regression** — Approve only named fixture differences, test old sent cases, natural corrections, consent, keyboard and dashboard.
- **Rollback** — Revert each change independently and retain original snapshots.

## 8 / Measure before optimizing

Reduce verified bottlenecks or maintenance costs. Addresses A06, B06, F05–06.

- **Scope** — react/, store.ts, frontend/src/*.css and helpers.
- **Depends on** — Baseline plus measured need.
- **Risk and effort** — Medium to high · 2–5 days study.
- **Acceptance and regression** — Repeat identical workloads and compare distributions, query plans, bundle and screenshots.
- **Rollback** — Discard unhelpful optimization, retain data and baseline.

## 9 / Gate any wider deployment

Authenticated access and operational recovery. Addresses S01–04, B04, B07.

- **Scope** — compose.yaml, Dockerfile, server, store, identity integration.
- **Depends on** — Separate production scope and access policy.
- **Risk and effort** — High · 2–5 weeks preliminary.
- **Acceptance and regression** — Operator and account denial, quotas, readiness, synthetic restore, privacy review and independent release sign-off.
- **Rollback** — Restrict to local synthetic pilot, disable real writes, reconcile external outcomes.

For each approved change, show current and proposed code, list side effects, freeze failing and parity fixtures, implement one responsibility, run focused checks, compare visual and behavioral evidence, then update [the tracker](10-progress-tracker.md). Stop on unexplained differences. Never use reset, destructive migrations or old snapshots as a rollback mechanism on customer storage.
