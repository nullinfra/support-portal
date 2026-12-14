# 10 / Progress and decisions

13 December 2026 · [B04 implementation and verification](11-b04-conversation-concurrency.md) · [Visual summary](B04-Concurrency-Report.pdf). The requested B04 change also resolved the B01 reset failure path. Merged onto the checkpoint and resume work, re-verified in isolation, awaiting deployment. The original Phase 1 documents and hashes below describe the pre-fix state. [Briefing](Support-Portal-Engineering-Review.pdf) · [Assessment](02-code-quality-audit.md) · [Roadmap](09-refactoring-roadmap.md)

| Stage | Status | Exit evidence |
|---|---|---|
| 1 Static audit | Delivered | Architecture, 12 scores, 27 findings, proposed design and roadmap |
| Discussion | Pending | Decisions below and permission for isolated baseline |
| 2 Baseline | Awaiting agreement | [Matrix and artifacts](07-testing-strategy.md), command results, measurements and failure captures |
| 3 Refactoring | B04 authorized individually, remaining work pending | Per-change before/after, tests, screenshots and rollback |
| Production | Outside current scope | Explicit release criteria, operator and customer controls |

## 14 December 2026 · Unused frontend props and state

Completed UX-SAFE item 11 at the user's request. [main.jsx](../../frontend/src/main.jsx) still keys [Shell](../../frontend/src/Portal.jsx) by conversation. Removed the unused `sessionId` prop and the unread copy of `intro` in the layout store. Shell still controls the intro animation. [Chat.jsx](../../frontend/src/Chat.jsx) now passes the selected assessment tab directly. The portal never opens it with boolean `true`. Commit `10d2ea7` had already removed `IntroOffer.sent`.

`npm run build` and all 42 tests in `npm test` passed. The [browser smoke test](../../tests/browser.mjs) passed on desktop and mobile against an isolated mock server, covering intro dismissal, assessment tabs, reload and reset. No UX changes were observed.

## Decisions to record

1. Should an existing confirmed description remain verbatim until the customer explicitly corrects it, with paraphrases confined to summary?
2. What counts as a confirmed free-text platform correction or explicit demo selection when an existing selection conflicts?
3. For an uncertain Send, should recovery continue to require reload or should it reconcile the original request automatically?
4. Should already-sent cases preserve the exact previous simulated engineer branch when matching rules change?
5. Which keyboard and validation changes are approved behavioral exceptions? Which deployments, if any, extend beyond the local demo?

## Finding ledger

| ID | Priority | Topic | Status |
|---|---|---|---|
| [F01](03-frontend-review.md) | P2 | Separate the turn stream from rendering | Open |
| [F02](03-frontend-review.md) | P2 | Bound sent-case polling | Open |
| [F03](03-frontend-review.md) | P2 | Keep page and chip actions aligned | Open |
| [F04](03-frontend-review.md) | P2 | Review tab focus and keyboard operation | Open |
| [F05](03-frontend-review.md) | P3 | Map overrides before any extraction | Open |
| [F06](03-frontend-review.md) | P4 | Remove only proven unused exports | Open |
| [B01](04-backend-review.md) | P1 | An unsuccessful reset can still erase history | Fixed with B04, rollback tested |
| [B03](04-backend-review.md) | P2 | Script matching uses the wrong case fields | Open |
| [B02](04-backend-review.md) | P1 | A retry cannot identify a committed turn | Open |
| [B04](04-backend-review.md) | P1 | Latest is inferred from timestamps | Fixed, tested on both databases |
| [B05](04-backend-review.md) | P2 | Snapshot reads assume today’s fields | Open |
| [B06](04-backend-review.md) | P2 | Full snapshots grow with every turn | Open |
| [B07](04-backend-review.md) | P2 | The turn timer does not bound the database | Open |
| [A01](05-agent-review.md) | P1 | A confirmed description can become an inference without a correction | Open |
| [A02](05-agent-review.md) | P2 | Partial cache usage can overstate estimated cost | Open |
| [A03](05-agent-review.md) | P1 | A valid response can skip investigation | Open |
| [A04](05-agent-review.md) | P1 | Free-text platform corrections can leave contradictory context | Open |
| [A05](05-agent-review.md) | P2 | End of stream can look like completion | Open |
| [A06](05-agent-review.md) | P2 | Step count alone does not bound context | Open |
| [A07](05-agent-review.md) | P2 | One function combines policy, metrics and transport | Open |
| [S01](06-security-and-production-readiness.md) | P1 | Tester isolation is browser-scoped | Open |
| [S02](06-security-and-production-readiness.md) | P1 | Dashboard access is global and workload is unmetered | Open |
| [S03](06-security-and-production-readiness.md) | P1 | Saved customer and model text enters the system message | Open |
| [S04](06-security-and-production-readiness.md) | P2 | Storage and operational safeguards need owners | Open |
| [T01](07-testing-strategy.md) | P1 | Service tests bypass the HTTP lifecycle | Open |
| [T02](07-testing-strategy.md) | P2 | Screenshots lack comparison gates | Open |
| [T03](07-testing-strategy.md) | P2 | Build does not check browser types | Open |

Per change record date, ID, approver, current and proposed behavior, side effects, owned files, fixture links, commands and results, before/after evidence, unexpected deltas, rollback rehearsal and final decision. A passing mock does not authorize paid inference.

## Reviewed inputs

SHA-256 prefixes for source identification. No secrets, database contents, generated client artifacts or test screenshots included.

```text
backend/draft.ts 1079826defc61dd9
backend/engineer-script.json e8298b667751f335
backend/model.ts 4d3d3cbf952870cd
backend/portal.ts 0ab529afb0b4d3c4
backend/react/agent.js 957b93346f8cb759
backend/react/context.js 0eb68f7c33f3a372
backend/react/deepseek.js 52041f07a2d98cca
backend/react/okf-reader.js 709787fd82f729a9
backend/react/tools.js 11adf097426d98bd
backend/server.ts 312cb56050121c09
backend/simulation.ts 0cb6d650e6881a9c
backend/store.ts ab460429732fa722
backend/world.js 9ab422acb0fd5577
frontend/src/app.css 50b95f55a15b95a6
frontend/src/Assessment.jsx 86fe5f87298e9b69
frontend/src/caseSummary.js e3b09a107db8d661
frontend/src/Chat.jsx daa654717998ca03
frontend/src/data.js 4134a336a6e21cc7
frontend/src/Developer.jsx 01f96b485d77a4bd
frontend/src/extra.css dbdec2aaaafba05b
frontend/src/Icon.jsx a744276d9e68b5a1
frontend/src/main.jsx 77cf9e627f900a39
frontend/src/Portal.jsx c26f85cba7090778
frontend/src/primitives.jsx 705dccc9c1a63441
frontend/src/reset.css 1baed09cf57446bc
frontend/src/Resources.jsx 9255282721bebf04
frontend/src/StepCard.jsx fd679f0c5c231906
frontend/src/styles.css dd3c594eb37e54c8
frontend/src/tokens.css ddf664bed8bc4d44
frontend/src/Workspace.jsx 181ab1f70d1fe291
frontend/vite.config.js 7614283777dc86fe
frontend/index.html d92102e0f165bd06
prompts/portal.md 2bebc34b0ae94f9b
prompts/system.md 52f623522a45db70
prompts/v7.md 17d38c8dddea9c68
tests/browser.mjs c0e644a93e3a5912
tests/draft.test.mjs 29a54dc1a83fffc4
tests/guidance.test.mjs 3e73afcb661da7f8
tests/portal.test.mjs 6439f2b6d1943e8a
tests/recovery.test.mjs 64db297b2f9833d1
IMPLEMENTATION-PLAN.md 4f546504493965a8
README.md 0fcb840525a8f86c
package-lock.json 3638610cd154ac32
package.json c3f9897069fb7f94
tsconfig.json a131e073d9020e13
Dockerfile ad2f94be53b24666
compose.yaml e25b5fc9f02b45ad
.dockerignore 14b8c12b1a88d07b
docs/bugs/BUG-001-guidance-workspace.md 9d82bca7a7211c7c
docs/bugs/BUG-002-progressive-case-draft.md 9d9f781578c3cc66
docs/bugs/BUG-003-vpn.md a42267ed8068749c
docs/Support-Portal-Evolution.pdf b7a558d140446f8e
docs/Support-Portal-Visual-Guide.pdf d7009367493237be
docs/frontend-handoff/Desktop-Flows.pdf d6c67d7b6ad0d96d
docs/frontend-handoff/Desktop-Whiteboard.html 05145af76ab52eb3
```
