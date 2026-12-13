# BUG-001 • Actionable advice appeared only in chat

## Incident and cause

The reported OS-AISA-40001 turn saved a 604-character answer, a reference to /keys/os-aisa-40001.md, a null page and no guidance. The workspace consequently displayed its ordinary chat-only fallback. The original model payload was not retained, so the precise raw response is unknown.

The original operating manual required interactive guidance for every applicable fix, even a single action. The standalone prompt described page kinds without preserving that rule. Its validator accepted long advice with no page. A regression test demonstrated this acceptance before the change.

## Changed behavior

- prompts/portal.md reserves chat for short explanations. A reported issue with a documented fix requires a guide, including when the customer asks what an error means. Group independent steps. Ask for one observation when it determines the next action. Preserve purely informational replies and direct requests for a case.
- backend/model.ts requires a reason for a null page and limits chat to 320 characters. It validates warnings, diagnostic instructions, steps, verification and evidence. Step citations also populate Resources. backend/react/tools.js supplies platform metadata for key pages.
- backend/react/agent.js allows one correction inside the current tool loop, retaining the documents already read. A sourced or newly researched chat-only answer receives an applicability check even when classified as information. A second invalid response leaves the prior saved view intact. backend/server.ts reports that failure.
- StepCard.jsx and Assessment.jsx display warnings before the steps. A diagnostic question can show the check and its source. main.jsx keeps the mobile workspace visible after resolution. Developer.jsx shows the proposed page, validation or review category and final selection on completed turns.
- get_content remains the only tool. No existing conversations are rewritten. Ask the question again to generate a new page.

## Evidence

One live synthetic turn for each input used 11 DeepSeek requests in total. Tests used the revised backend directly with isolated synthetic history. No customer session was submitted.

| Input | Result | Elapsed |
|---|---|---|
| Reported OS-AISA-40001 twice and asked what it meant | Three cited steps, a progress-loss warning and a verification question on the first candidate | 3.07 s |
| Asked how to continue after reaching Mentor's conversation limit in ODC without the code | One sourced choice asking which Mentor interface was in use | 7.53 s |
| Asked only for a definition of Mentor in ODC | Chat-only definition after the applicability check | 4.19 s |

The browser run used an isolated Docker project with PostgreSQL, the simulated provider and real OKF reads. It verified three steps, warning, clickable sources, assessment, reload, resolution on mobile, the unsuccessful VPN path, review, simulated send and engineer reply. [Desktop capture](guidance-desktop.png) and [mobile capture](guidance-mobile.png) show the simulated case.

The regression suite includes tests/guidance.test.mjs, tests/recovery.test.mjs and tests/browser.mjs. The recovery tests pass in-memory provider streams through the production parser. They cover malformed output, incorrect platform, retained reads, incorrect informational classification, legitimate chat-only answers and a dependent check.

## Limits

The model still judges relevance and whether an action is warranted. A second misclassification is possible. Checking an opened path cannot establish that every claim follows from it. The additional review costs one more model call for ordinary researched chat-only answers, plus any further reads the model requests within its turn budget. Failed validations are logged without raw content. The dashboard lists completed turns only. The three live examples are a smoke test, not a reliability estimate.
