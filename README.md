# Independent support portal

React and Tailwind render the four entry choices, the three-pane workspace and mobile tabs. Node.js and TypeScript handle conversations and validation. The ReAct loop and OKF reader in backend/react come from okf-react-agent. The sole model tool is get_content. The final JSON response supplies the visible answer, requested step, sources and optional draft changes.

## Start locally

Use Node.js 24.12+ or 26 and npm. From this directory run

```sh
npm ci
npm run build
npm start
```

Open [the portal](http://127.0.0.1:4100). One process serves both the browser build and the API. Without database settings it uses PGlite, an embedded PostgreSQL build stored in .portal-db. Run only one instance per local data directory. For a PostgreSQL server set DATABASE_URL or the standard PGHOST, PGDATABASE, PGUSER and PGPASSWORD variables. On startup the service creates the turns table and an active_conversations table pointing to one saved revision per browser owner and persona. On first upgrade, stop all old writers before starting the new service. Existing snapshots are preserved. See the [B04 migration and rollback notes](docs/code-quality/11-b04-conversation-concurrency.md). A browser cookie separates testers. Reset demo clears both personas for the current browser.

## Try a conversation

The sample configuration selects a simulated model. Try “My VPN drops every hour”, choose O11 and IKEv2, select Still broken and review the draft. Only the Send case button creates a simulated case. Reload to see the engineer reply. Also try OS-APPS-40017 and OS-APPS-49999. The simulated provider handles selected examples and still executes real reads against the bundled v7 files. It cannot answer arbitrary product questions.

For live answers, create a private .env from .env.example, set MODEL_MODE=live and DEEPSEEK_API_KEY, then restart. The server calls DeepSeek directly. Questions, recent conversation history, simulated context and document content are sent to the configured model. Use synthetic data. Keep keys out of source control. The deployment has no connection to real customer systems.

## Diagnostics

Set DEV_TOKEN to a long random value in .env and restart. Open [developer runs](http://127.0.0.1:4100/developer) and enter that value. Access is disabled without a token. The last 100 completed model turns include duration, tool reads and usage when supplied. Set all three PRICE_*_PER_M values in USD per million tokens to show estimates. Mock calls have no billable usage. The dashboard excludes prompts, credentials, raw provider responses and customer message text.

## A2A agent for ODC

`npm run a2a` starts a separate A2A 0.3.0 server around the same ReAct agent, for the ODC A2A connector. It serves the agent card at `/.well-known/agent-card.json` and JSON-RPC at `/a2a`. Every call needs the `X-API-Key` header set to `A2A_API_KEY`. With `A2A_ECHO=1` it answers "echo: <question>" without a model and logs each request's shape with its text redacted. Set `A2A_ECHO_DELAY_MS` to find the caller's timeout. Each live run stops after `A2A_BUDGET_MS`. Set `A2A_PUBLIC_URL` to the HTTPS address ODC uses. See [the ODC A2A study](docs/odc-study/A2A-ReAct-agent-in-ODC.md).

## Docker Compose

Set a new POSTGRES_PASSWORD in .env. Run `docker compose up --build` and open the same local URL. Stop a local server on port 4100 first. Compose serves the compiled client and API together, mounts knowledge read-only and stores PostgreSQL 17 in a named volume. It uses separate storage from local PGlite.

## Verification

For the O11 analytics investigation, see [analytics regression tests](docs/bugs/BUG-004-analytics.md). The optional live tests send synthetic messages and bundled documentation to the configured provider and can incur charges.

Run `npm test` for the isolated model, validation, database and conversation tests. The concurrency tests default to in-memory PGlite. For PostgreSQL, set `PORTAL_TEST_POSTGRES` to a disposable database URL and run `node --test tests/concurrency.test.mjs`. The test creates and removes a unique schema. Leave this variable unset for normal runs. For the browser test, start a mock server, run `npx playwright install chromium` once and then `npm run smoke`. Set CHROMIUM_PATH to use an existing browser. PORTAL_URL overrides the test URL. Export DEV_TOKEN to exercise the authorized dashboard. Browser tests save local PNG captures.

## Current pilot limits

Use this build on localhost with simulated records. It lacks production identity, authorization for real accounts, retention controls, distributed queuing and real engineer integration. History uses the last 24 messages plus the saved view. The browser streams progress and displays the answer once the structured output passes validation. A stopped or interrupted turn may require reloading to check its outcome. Source checks verify opened paths and platform folders, not the truth of every claim. The agent can request confirmation, single or multiple choices, text, versions, forms, explicit demo infrastructure selection, guidance, schedules and case review. Full parity across live journeys remains to be verified.

## Investigation and context

The model starts with a name and organization. The portal preloads the read-only v7 index on each turn. The agent follows links with get_content before technical questions. Subsequent requests include the latest 24 messages, saved draft, findings, platform, previous interaction and document paths. The infrastructure picker list stays in the UI. DeepSeek chat completions are stateless. The server matches the previous assistant response ID to a checkpoint inside the same conversation snapshot. The next request includes up to 24,000 characters of compatible successful document reads, prioritizing cited pages. This lets the model answer follow-ups without repeating those tool calls. The system prompt, history and saved evidence still count as request input. Missing or unmatched IDs fall back to ordinary traversal. The checkpoint stays out of browser views and developer metrics, which report only the number of reused reads in resumedReads. Start a new conversation after replacing the read-only knowledge bundle. The mock provider uses scripted examples solely for repeatable tests.

Findings are optional. A new set replaces the last one and null clears it. Each cause needs a compatible opened source and a quote from the customer's messages. These checks cannot verify the interpretation. The customer can inspect findings in the workspace and review draft details, unknowns, requests and attempts before sending.
