# 02 / Engineering assessment

**Keep the single service and the single-tool agent.** The most valuable change is to make failure outcomes testable before touching behavior. A reset can commit its deletion independently of replacement. A valid answer can alter the confirmed report. A committed turn can lose its response. Each deserves an isolated reproduction before any fix.

[Current architecture](01-current-architecture.md) · [PDF briefing](Support-Portal-Engineering-Review.pdf) · [Proposed structure](08-proposed-architecture.md) · [Roadmap](09-refactoring-roadmap.md) · [Tracker](10-progress-tracker.md)

## Scorecard

Scores are engineering judgments for the current pilot and its path to production. 9–10 means strong evidence across failure paths, 7–8 a coherent implementation with localized gaps, 5–6 meaningful uncovered risks, 3–4 substantial constraints, 1–2 missing fundamentals. Performance and scale scores reflect code paths only. No timing or throughput was measured.

| Area | Score /10 | Main evidence and problems | Recommended improvements |
|---|---:|---|---|
| Frontend architecture | 7 | Pane separation and cleanup are sound. App mixes transport, polling and rendering. | Extract decoder and lifecycle behind existing panes. F01–04 |
| Backend architecture | 6 | Clear store and draft roles. Reset and replay have incomplete failure semantics. | Transaction and commit tests first. B01–04 |
| Agent architecture | 7 | Single bounded loop, cited steps and one repair. Technical questions and paraphrases depend on policy. | Replay evidence and correction cases. A01, A03–04 |
| Type safety | 5 | Strict backend roots and strong Zod reply checks. Weak view, JS and snapshot typing. | Separate model, stored and browser schemas. T03, B05 |
| Maintainability | 6 | Readable small modules alongside a 416-line model adapter with several roles. | Split pure checks and metrics. A07, F03 |
| Reusability | 7 | Shared primitives, sources and outcomes. Two form serializers and multiple action mappings. | Share exact pure encoders only. F03 |
| Performance | 6 | Bounded iterations and recent messages. Repeated context, full views and overlapping polls. | Measure before caching or indexing. F02, B06, A06 |
| Security | 5 | Useful local isolation and least-capability tool. Browser identity, global runs and mixed-trust context. | Keep demo local. Require deployment controls. S01–04 |
| Testing | 6 | 27 test declarations, real reads and parser fixtures. Limited failure and visual gates. | Isolated HTTP, Postgres and whiteboard comparisons. T01–02 |
| Scalability | 4 | Local owner lock and repeated JSONB history. No multi-worker current-generation guard. | Race tests and conditional commit. B04, B06 |
| Production readiness | 3 | Deliberate pilot. Real identity, retention, recovery and operations remain open. | Gate wider deployment on S01–04 and B07. |
| Developer experience | 7 | Short setup, lockfile, mock and useful incident notes. Older plan claims and missing static checks. | Add reproducible isolated checks and clarify history. T03, A07 |

## Defect register for separate product decisions

These are deterministic code paths identified by inspection. Frequency, actual customer impact and browser reproduction are unverified. No fixes are authorized here.

| ID | Minimal condition | Result to reproduce | Decision before changing |
|---|---|---|---|
| [B01](04-backend-review.md) | Reset all, delete succeeds, insert fails | Both personas lost on failed operation | Require atomic failure |
| [A01](05-agent-review.md) | Confirmed report, short reply, new model paraphrase | Description becomes inferred | Define valid customer correction |
| [B03](04-backend-review.md) | Script match only in asks or in a field name | Wrong simulated engineer branch relative to reference | Protect historic sent cases |
| [A02](05-agent-review.md) | Provider reports cached subset without miss count | Estimate can charge cached input twice | Establish usage semantics |

## Prioritized index

P0 critical means immediate containment. None established. P1 high covers material correctness, reliability or deployment gates. P2 medium covers bounded failures and recurring engineering costs. P3 low covers local maintainability. P4 optional covers preferences. Production prerequisites apply before broader access. They do not disqualify an intentionally synthetic local demo. Efforts in the detailed reviews are engineering days for one engineer with fixtures available. Risk refers to changing the code.

| Priority | ID and review | Finding | Classification |
|---|---|---|---|
| P1 | [B01](04-backend-review.md) | An unsuccessful reset can still erase history | Defect · reset atomicity |
| P1 | [B02](04-backend-review.md) | A retry cannot identify a committed turn | Architecture · replay |
| P1 | [B04](04-backend-review.md) | Latest is inferred from timestamps | Architecture · concurrency |
| P1 | [A01](05-agent-review.md) | A confirmed description can become an inference without a correction | Defect · customer evidence |
| P1 | [A03](05-agent-review.md) | A valid response can skip investigation | Architecture · evidence |
| P1 | [A04](05-agent-review.md) | Free-text platform corrections can leave contradictory context | Architecture · correction |
| P1 | [S01](06-security-and-production-readiness.md) | Tester isolation is browser-scoped | Production prerequisite · identity |
| P1 | [S02](06-security-and-production-readiness.md) | Dashboard access is global and workload is unmetered | Production prerequisite · operations |
| P1 | [S03](06-security-and-production-readiness.md) | Saved customer and model text enters the system message | Architecture · context trust |
| P1 | [T01](07-testing-strategy.md) | Service tests bypass the HTTP lifecycle | Coverage risk · integration |
| P2 | [F01](03-frontend-review.md) | Separate the turn stream from rendering | Architecture · transport |
| P2 | [F02](03-frontend-review.md) | Bound sent-case polling | Architecture · effects |
| P2 | [F03](03-frontend-review.md) | Keep page and chip actions aligned | Maintainability · interactions |
| P2 | [F04](03-frontend-review.md) | Review tab focus and keyboard operation | Accessibility · interaction |
| P2 | [B03](04-backend-review.md) | Script matching uses the wrong case fields | Defect · simulated replies |
| P2 | [B05](04-backend-review.md) | Snapshot reads assume today’s fields | Architecture · durability |
| P2 | [B06](04-backend-review.md) | Full snapshots grow with every turn | Architecture · storage |
| P2 | [B07](04-backend-review.md) | The turn timer does not bound the database | Architecture · failure handling |
| P2 | [A02](05-agent-review.md) | Partial cache usage can overstate estimated cost | Defect · cost estimate |
| P2 | [A05](05-agent-review.md) | End of stream can look like completion | Architecture · provider streaming |
| P2 | [A06](05-agent-review.md) | Step count alone does not bound context | Architecture · resource use |
| P2 | [A07](05-agent-review.md) | One function combines policy, metrics and transport | Maintainability · provider |
| P2 | [S04](06-security-and-production-readiness.md) | Storage and operational safeguards need owners | Production prerequisite · data lifecycle |
| P2 | [T02](07-testing-strategy.md) | Screenshots lack comparison gates | Coverage risk · visual |
| P2 | [T03](07-testing-strategy.md) | Build does not check browser types | Maintainability · type coverage |
| P3 | [F05](03-frontend-review.md) | Map overrides before any extraction | Maintainability · CSS |
| P4 | [F06](03-frontend-review.md) | Remove only proven unused exports | Preference · cleanup |

## Method and limits

Static review of standalone source, manifests, deployment files, tests, prompts, knowledge reader, documentation and handoff data. Compared relevant plugin behavior and sibling ReAct files. Reviewed reader mechanics and bundle inventory (4,553 Markdown files), without assessing the accuracy of each article. No application changes, running-service probes, tests, build, timing samples, visual parity claims, customer records or paid inference. The review does not establish that the running image matches the source. Code snippets in findings are excerpts or minimal illustrations. Proposed code is illustrative and requires discussion.

The design priority is cohesion. Extract the stream decoder because chunk handling has failure cases, the store transaction because two writes must succeed together, and the reply inspector because policy needs fixture tests. A service per endpoint, a new state library, an event-store rewrite and an additional model tool have no demonstrated benefit here.
