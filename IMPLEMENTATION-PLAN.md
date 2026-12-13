# Production support portal • working plan

The complete live [support profile](../Harness/SupportPortalExperience/harness-plugin/README.md) is the agreed reference for both appearance and agent behavior. The existing okf-react-agent ReAct loop will replace the Harness loop. The standalone application must install, build, test and run without DeepSeek Harness. The [clickable React concept](../Harness/SupportPortalExperience/front-end-react/README.md) has scripted journeys and a different assessment dialog. Use the live plugin for parity tests.

## First build • full React and Tailwind portal with one tool

Reproduce the live portal from the first build. Keep the centered chat with four entry choices, the transition after the first message, Resources on the left, the workspace in the center and resizable chat on the right. Preserve mobile navigation, the assessment dialog, persona switching and reset. Use React with Tailwind CSS 4 and retain the existing design tokens, component CSS, fonts, icons and motion.

Keep the existing ReAct agent’s `get_content(path, section?)` as the sole knowledge tool throughout the project. Connect the portal to a standalone Node backend and the existing ReAct loop. Select OKF v7 explicitly and preload its root index. Let the model follow links, read sections and ask follow-up questions. Keep the existing read limits and platform filtering. Show successful document reads in Resources using the tool’s resolved path and title.

The agent returns a visible answer and structured JSON for the workspace. Keep `get_content` as the only model tool even after adding forms, customer context and case review. The backend supplies authorized context, validates each response and handles user actions.

The first build exposes only `get_content`. Test a documented error code, a follow-up that depends on the previous answer and an undocumented code. Check that the model receives exactly one tool definition on every request and that a failed read never appears as a supporting source.

## Version one • live agent with simulated customer data

The first release runs the extended ReAct agent against OKF v7. It chooses questions, opens documentation, drives the page and prepares drafts during the conversation. Simulate customer and support systems. No real case is created, no engineer is contacted and no customer environment is accessed.

| Backend responsibility | Version one | Later integration |
|---|---|---|
| Identity and access | Keep Tomas and Inês, persona switching and reset. Isolate each tester’s demo sessions. | Resolve the signed-in user and authorized accounts through the identity service. |
| Customer context | Reuse [sample infrastructures, related records and case history](../Harness/SupportPortalExperience/harness-plugin/src/world.js). | Query the authorized customer and support systems. |
| Case submission | Save a simulated case and return a demo reference. | Submit the reviewed revision and record the support system’s receipt. |
| Engineer updates | Deliver [scripted replies](../Harness/SupportPortalExperience/harness-plugin/data/engineer-script.json) for the simulated case. | Receive case updates through the support system’s API. |

Define these operations behind backend interfaces from the first implementation. Keep the same response fields and visible events when switching providers. Run shared tests against the simulations and later against test integrations. Version one includes only simulated customer and case providers. Keep real credentials for those systems out of the deployment.

## What makes the experience work

Imagine a partner typing “My VPN drops every hour.” The agent can ask which infrastructure is affected. The workspace shows the picker and chat offers recent choices. Selecting one sends a visible reply into the same conversation. When the agent opens a relevant guide, Resources updates. When it offers instructions, the center pane shows the steps. If the partner asks for a case instead, the draft must distinguish a suggested check from one the partner actually tried. A chatbot returning a paragraph of advice would lose that distinction.

| Responsibility | How it works today | What to preserve |
|---|---|---|
| Entry and layout | [Portal.jsx](../Harness/SupportPortalExperience/harness-plugin/ui/src/Portal.jsx) starts with centered chat, then docks it after the first human message. React owns pane widths, minimize, mobile navigation and reduced motion. | Four entry tiles, free text, transition timing, focus, responsive layout and restored sessions |
| Chat | [index.jsx](../Harness/SupportPortalExperience/harness-plugin/ui/src/index.jsx) retains a Harness session per demo persona. [Chat.jsx](../Harness/SupportPortalExperience/harness-plugin/ui/src/Chat.jsx) embeds the Harness transcript and composer. The plugin adds compact tool rows, placeholders and quick replies. | Streaming text, pending submissions, tool progress, queued input, interruption, errors and retry behavior. Verify each against the reference. |
| Page actions | [StepCard.jsx](../Harness/SupportPortalExperience/harness-plugin/ui/src/StepCard.jsx) renders the current question, form, picker, schedule, guidance or review. Controls wait until the agent stops and the step is unanswered. | Each action appears once in chat. The matching page and chips advance together. An old tab cannot answer a newer step. |
| Agent | [Profile](../Harness/SupportPortalExperience/harness-plugin/cordis.patch.yml) selects DeepSeek Flash and compaction. [Manual](../Harness/SupportPortalExperience/harness-plugin/agent/manual.md), v7 root, case schema and playbooks define the job. | Pin the exact rendered prompt, tool definitions, model settings and bundle version for comparison. Preserve corrections and unknowns across turns. |
| Tools | Three [knowledge tools](../Harness/SupportPortalExperience/harness-plugin/src/okf.js) traverse read-only pages. Twelve [support tools](../Harness/SupportPortalExperience/harness-plugin/src/tools.js) handle customer context, page, resources, findings and cases. A tool returns model-facing text and structured data for the UI. | Keep these two outputs distinct. Derive controls from validated data. Never parse the answer to decide what action occurred. |
| Shared state | [state.js](../Harness/SupportPortalExperience/harness-plugin/src/state.js) matches calls to successful results by ID, folds them with user messages and engineer records, and publishes only the view. [Harness session controller](../Harness/packages/api/session-controller/README.md) supplies history and live updates. | One ordered history drives transcript, resources, findings, current step and draft. Keep consent and citation bookkeeping on the server. |
| Evidence and handoff | [Host plugin](../Harness/SupportPortalExperience/harness-plugin/src/index.js) can ask the model to correct a bad citation once. Customer records, case numbers and timed engineer replies are simulated. | Test source relevance separately from checking that a path was opened. Require a real system receipt before displaying a real case number. |

## How the standalone ReAct agent fits

The sibling okf-react-agent project is a useful evaluation application. Its public/index.html uses browser JavaScript to display runs, timings, costs, files and answers. Its src/server.js exposes POST /api/run, model options and run history. Each src/agent.js invocation starts with only a system prompt and one question. It handles multiple sequential calls to one tool, get_content, within a bounded loop. A second question starts over. The provider streams into src/deepseek.js, but the browser receives lifecycle events and the assembled answer. Disconnecting stops writes to that browser while the run can continue.

Both v7 trees contain 4,553 byte-identical Markdown files. Explicitly select v7 for comparisons because the standalone configuration falls back to normal. Keep its fake provider, evaluation questions, latency and usage measurements. Test platform filtering separately because changing the pages visible to the model could change its choices. Keep raw audit files and run endpoints private. The final stream event includes the recorded run, including prompt and provider details.

## Architecture decision

Use the existing ReAct implementation as the only model and tool loop. Preserve the live Harness profile separately for comparison during migration. Keep the existing single-question evaluation mode available for regression tests. The React frontend owns the transcript, composer, tool rows, quick replies and portal panes. The Node backend owns conversation history, event delivery, model calls, tools and simulated integrations. It calls the DeepSeek model API directly with a server-side credential.

### Project layout and deployment

The independent project lives in `Documents/support-portal`. The reference links in this plan point to the original source for comparison during development only.

| Location | Responsibility |
|---|---|
| frontend/ | React, Tailwind CSS 4 and the portal components. Keep the developer dashboard on a separately authorized route. |
| backend/ | Node.js with TypeScript, the ported ReAct loop, DeepSeek client, API, response validation, simulated services and PostgreSQL migrations |
| knowledge/ | Versioned read-only OKF v7 content |
| prompts/ | ReAct instructions, response examples and adapted portal playbooks |
| Project root | Dockerfiles and Docker Compose configuration for frontend, backend and PostgreSQL |

Use Docker Compose from the first build. Mount knowledge read-only, supply the model key only to the backend at runtime and retain PostgreSQL data in a named volume. Run migrations before accepting requests. Verify startup with a clean database and resume after container recreation.

PostgreSQL stores conversations scoped to tester and persona, ordered events, draft revisions, simulated cases, engineer updates and run metrics. Enforce unique conversation sequence numbers and client request IDs. Commit the answer and corresponding view update together. Confirm that replay after a disconnect cannot create duplicate messages or cases.

The developer dashboard preserves the existing run timeline, model and tool durations, token usage, estimated cost and pages read. Link each run to its conversation and turn. Record the pricing configuration used for estimates. Keep diagnostic routes and data inaccessible to ordinary portal users. Test access at the API as well as in the UI.

### Structured response

After any document reads, the model returns one JSON object. The following proposed example asks the customer a question and gives React the matching choices.

```json
{
  "answer": "Which platform are you using?",
  "page": {
    "kind": "choice",
    "title": "Which platform are you using?",
    "options": ["O11", "ODC", "I don’t know"]
  },
  "sources": []
}
```

Render only the answer in chat. Map the validated page kind to an existing React component. Use the same options for the workspace and quick replies. The backend assigns a step ID and checks it on reply. Support a null page for answers with no next step. Extend the schema to cover guidance, forms, findings and proposed draft edits. The backend resolves source references against successful reads, checks permitted fields and renders only authorized customer records.

Stream read progress immediately. For the first implementation, validate the complete JSON before publishing the answer and workspace together. Measure the effect on first visible text against the reference. On malformed output, request one correction, then retain the previous view and show a retry option if it still fails. Never display raw JSON or execute a case submission from model output. Test invalid page kinds, stale choices, unsupported citations and attempted submission through JSON.

### Independence checks

- Package the JSX, CSS, icons, design tokens and build dependencies in the new project. Replace the plugin loader, injected slots and Harness-specific chat selectors. Remove paths into the sibling React concept and its node_modules.
- Replace Cordis registrations, session hooks, projection handles and profile settings with application-owned modules and configuration. Package the ReAct source, manual, schema, playbooks, v7 bundle, demo fixtures and replay tests with the application.
- In a clean environment containing only the new project and declared dependencies, install from the lockfile, build and run the VPN journey against a fake model. Restart the backend and verify that the transcript, draft and simulated case survive. Repeat a live model smoke test with a separately supplied API key. Neither run may require the Harness checkout, CLI, packages, home directory, launch token or running services.

### Changes to the ReAct application

| Existing code | Proposed change | Acceptance check |
|---|---|---|
| src/agent.js | Add conversation history to the existing single-tool loop. Preserve tool call IDs and commit results in order. Validate the final structured response. | The next turn remembers earlier answers and corrections. The agent can open a guide, propose a draft update and display a question. |
| src/context.js and prompts | Start with the existing ReAct v7 prompt. As portal features are added, adapt the manual and playbooks to use `get_content` and include only available actions. | No active instruction references `okf_open`, `okf_peek` or `okf_list`. Compare supported answers and visible steps with the reference. |
| src/tools.js | Keep `get_content` for all document access. Map successful reads to Resources and citation checks. | Verify resolved paths, section reads, platform decisions and missing pages. The complete portal still has one model tool. |
| src/deepseek.js | Assemble structured output and support cancellation. Keep internal provider details private. | Users see progress during reads. Stopping a turn prevents further tool calls and marks unfinished work. |
| src/server.js and src/audit.js | Add durable conversations, ordered events, per-conversation queues and a customer-safe stream. Restrict detailed traces to authorized diagnostics. | Refresh restores both transcript and page. Two simultaneous conversations cannot read or modify each other. |
| Portal state and host hooks | Reuse the state reducer with an event adapter. Port citation review, the correction attempt, consent and engineer events. | Feed identical fixture events to both implementations and compare the public view after each event. |

## Proposed application interface

The browser creates or resumes an authorized conversation, reads a snapshot and follows an ordered stream from the last sequence it applied. A message carries a client request ID. A page response also names its step and selected value. The server validates the selection and records the readable reply used by chat and the model. A separate cancel operation targets a specific turn. The server acknowledges queued, accepted, stopped and failed work explicitly.

Publish only customer-visible text deltas, compact tool status, versioned portal views, case updates and turn status. On reconnect, replay missed events or fetch a fresh snapshot if the cursor expired. Ignore duplicates. Keep ephemeral text separate from committed messages so refresh never doubles an answer. Persist the last guidance used by the assessment when parity requires it. Today the UI caches it in memory by session.

Bind every conversation, subscription, resource and case to the authenticated user and authorized customer accounts. Resolve infrastructure access on the server. Remove demo switching and reset from customer builds. Keep provider credentials, raw tool data, internal prompts and diagnostics behind the service. Decide permitted data, retention, deletion, regional hosting and log access before using real customer content.

## Delivery order and acceptance

1. **Build the complete frontend and connect the single-tool agent.** Move the live plugin JSX, icons, CSS and design tokens together. [The build](../Harness/SupportPortalExperience/harness-plugin/ui/build.mjs) currently imports the concept’s assets and build dependencies. Replace session hooks and slot injection with standalone React components. Compare the opening screen, docking transition, panes, transcript, composer and tool rows on desktop and mobile. Run the three agent checks above without Harness.
2. **Prove one end-to-end journey.** Run the hourly VPN flow through the proposed API using the extended ReAct loop in a clean environment without Harness. Select infrastructure from chat and from the page in separate runs. Require equivalent state, a cited guide, review with the untried step correctly labeled, simulated submission, engineer reply and reload. Test interruption and a dropped connection mid-turn before expanding scope.
3. **Verify all journeys.** Expand coverage to the [12 runbook journeys](../Harness/SupportPortalExperience/harness-plugin/test/LIVE-RUNBOOK.md). Compare screenshots, visible transcript, sources and page state on desktop and mobile. Cover all four paths, correction, missing knowledge and resolution without a case. Allow the internal knowledge calls to differ.
4. **Release version one.** Run the reference journeys with synthetic inputs. Verify that two testers using Tomas cannot see each other’s conversations, that reset affects only the current tester and that Send produces only a simulated case. Compare time to actionable step, tool count, cost, supported answers, repeat questions and handoffs against the reference.

## After version one

Connect identity and read-only customer data first. Validate account switching and stale selections. Then integrate submission and engineer updates in a test environment. Test duplicate delivery, unknown outcomes and revoked authorization before enabling real submission. Roll out to a limited cohort with a fallback to existing support and an independent switch to disable case writes. Reconcile in-flight submissions before retries or rollback.

## Decisions that affect production behavior

- **Send consent.** The current button sends plain text. With review open, the existing guard accepted “What happens if I press Send?” and retained an earlier “Send” after “Wait, I need to edit this.” Propose an explicit confirmation bound to user, account and reviewed draft revision. A typed request can show that same confirmation. Edits invalidate it. Deduplicate submissions and reconcile timeouts with the case system. This changes the current typed-send shortcut.
- **Citation timing.** Compare first visible text and first actionable step with the live portal before deciding whether to stream provisional answer text.
- **Pilot scope.** Confirm who can access the demo, required languages, history, file uploads, expected concurrency, response targets and model restrictions. Agree on representative conversations and who signs off. Exact replay is testable with fixed events. Live model wording can vary.

## Evidence from this review

The portal’s 34 local tests and the standalone agent’s 23 local tests passed. The review also compared v7 Markdown content and exercised the consent function with synthetic text. No live model calls, browser parity run, real case transactions or load tests were performed. This plan describes proposed work.
