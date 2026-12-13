# 06 / Security and production readiness

**Decision for this review** — keep the synthetic localhost pilot scoped as described in README.md. Production prerequisites below depend on a different deployment. These are defensive design observations from source. No penetration tests, credential inspection, live data sampling or advisory scan were performed.

```mermaid
flowchart LR
  Browser[Browser owner + persona] -->|same origin| API[Node service]
  Operator[Developer bearer] --> Runs[Runs · global metrics]
  Runs --> DB[(turns)]
  API --> DB
  API -->|selected context and documentation| Provider[Live provider]
  KB[Read-only v7] --> API
  Provider -->|untrusted JSON| Validate[Validation]
  Validate --> Draft[Draft only]
  Browser -->|explicit submit| Review[Review and sequence guards]
  Review --> Demo[Simulated case]
```

Existing controls include SameSite Strict and HttpOnly, origin-host and Fetch Metadata checks, no-store, nosniff, a self-restricted CSP with inline styles allowed, a static file allowlist, parameterized SQL, read-only knowledge mount, loopback publishing, non-root final image and a dashboard disabled without a token. The frontend displays React text. New resource URLs are filtered by HTTPS prefix. That check does not establish a trusted publisher.

### S01 P1 / Tester isolation is browser-scoped

**Production prerequisite · identity** · 5–10 days after identity choice · high risk  
backend/server.ts:58–96,115–134, backend/store.ts:73–98, compose.yaml:15–31

**Current code** — `owner = crypto.randomUUID()`. A UUID cookie separates browser profiles and both demo personas are selectable. It carries no authenticated account membership. Optional SECURE_COOKIE is not passed by this Compose file. This is intentional for local HTTP.

**Recommendation** — Before real data, require authenticated sessions, account checks at every read and write, secure transport, rotation and revocation. Keep demo mode isolated. Bind approval to the authorized reviewed revision before real submission. This limits access to the intended customer.

**Regression check** — Synthetic accounts, expired session, switched membership, stale review, cross-owner reads and reset. Verify denial without existence disclosure or writes.

### S02 P1 / Dashboard access is global and workload is unmetered

**Production prerequisite · operations** · 3–5 days · medium risk  
backend/server.ts:64–77,103–114,136–150, frontend/src/Developer.jsx:5–18, compose.yaml:15–35

**Current code** — `WHERE metrics IS NOT NULL ORDER BY created DESC LIMIT 100`. One shared bearer grants all recent run metrics and conversation IDs. The busy set limits a single owner in a process. No global provider admission limit, operator audit trail or request rate policy appears here. Loopback restricts deployment exposure.

**Recommendation** — For wider use, restrict runs to approved operators, rotate secrets, audit access without token values, limit concurrency and spend per principal and service. Separate live and mock budgets. This bounds workload and exposure.

**Regression check** — Mock operator roles, missing and expired credentials, simultaneous owners, saturation and cancellation. Check that logs exclude headers, customer text and raw provider data.

### S03 P1 / Saved customer and model text enters the system message

**Architecture · context trust** · 2–4 days · high model behavior risk  
backend/model.ts:224–235, backend/portal.ts:113–132, backend/react/context.js:41–64, prompts/portal.md:3–13

**Current code** — `JSON.stringify(context)`. Portal policy tells the model to treat saved text and documents as data. Serialization does not enforce that distinction. Prior titles, draft fields and tool content may contain irrelevant instructions. Picker lists are withheld on the previous-page path but selection is matched by exact code or display text outside picker state too.

**Recommendation** — Keep the person allowlist, separate trusted policy from labeled data, and test role placement before a prompt change. Agree whether a bare code counts as explicit demo selection. Keep the application as the sole authority for send. This reduces accidental over-disclosure and policy drift.

**Regression check** — Capture synthetic first and later requests. Check no role, account list or unrelated records. Include instruction-like document prose, a quoted code, ordinary greeting and explicit picker selection. Assert no submission from text.

### S04 P2 / Storage and operational safeguards need owners

**Production prerequisite · data lifecycle** · 3–6 days · high operational risk  
backend/store.ts:6–21, compose.yaml:1–36, Dockerfile:1–20, .dockerignore:1–8, README.md:13–30

**Current code** — `portal-data:/var/lib/postgresql/data`. Named storage survives restarts. Fresh starts retain full text and live use sends context externally. The service also creates its table. Compose uses the DB initialization user for the app. No retention, restore rehearsal, app readiness check or resource policy is defined here.

**Recommendation** — Before customer data, approve processing and retention, separate migrations from runtime privileges, use managed secrets, health/readiness and resource limits. Rehearse restore in isolated storage. Keep .env and local data out of builds. Never purge existing history as cleanup.

**Regression check** — Inspect final image manifest, deny DDL for runtime after bootstrap, simulate DB outage, restore a synthetic backup and verify history and consent. Check no live secrets in artifacts.

## Dependency and logging review

The lock contains 103 package entries including the root. Direct runtime dependencies serve UI, SQL, embedded storage, YAML parsing and validation. No clear unused runtime package emerged. Docker uses npm ci and omits dev dependencies in the final image. Node and PostgreSQL image tags can move. Record image digests, scan the lockfile and deployed images with approved tooling, and rehearse updates. No claim about current vulnerability status follows from version inventory.

Keep metrics selective. The ReAct emitter can carry request bodies, responses and headers (agent.js:60–77), whereas model.ts:246–289 selects timing, paths and usage. Never log the full emitter. Include validation reason codes and aggregate failure counts. Avoid sensitive paths or identifiers in general logs. Verify log redaction before enabling new diagnostics.

Design references for future rollout include [OWASP session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) and [OWASP prompt injection prevention](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html).
