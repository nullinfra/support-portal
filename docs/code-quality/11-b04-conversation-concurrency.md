# B04 / Concurrent requests and active conversations

**13 December 2026 · P1 · implemented and verified in isolation**  
[Visual report](B04-Concurrency-Report.pdf) · [Original finding](04-backend-review.md) · [Progress](10-progress-tracker.md)

## Result

Two requests with the same established browser owner and persona now share one active conversation. A delayed response cannot overwrite a fresh start or bring back a persona cleared by Reset demo. The saved conversation and its current revision change together, even across Node processes using the same PostgreSQL database. The same transaction fixes B01, where a failed reset could lose both personas.

The change was merged onto the newer checkpoint and conversation-resume work in the standalone portal, then every check below was repeated on the merged code. The source is ready for a coordinated upgrade. No live instance was restarted. No existing database was migrated, queried or reset during testing. The original audit is retained as a historical record. The broader regression baseline and other refactors are outside this targeted change.

## How the failure happened

Previously the server looked up the latest snapshot by time. With no existing snapshot, each GET could start a distinct conversation. The process-local busy set only covered POST requests handled by one process. It could not coordinate GET requests or another server. The primary key prevents two rows with the same owner, persona, conversation and sequence. Two distinct conversations have different keys. A delayed turn from an older conversation can therefore insert successfully and look newer than a reset.

| Synthetic interleaving | Before | After |
|---|---|---|
| Two lookups see an empty history | Two distinct IDs | One saved initial revision |
| A starts a turn, B starts fresh, A finishes | Old conversation becomes latest | Old save rejected, fresh conversation remains active |
| B clears both personas while A works | A can recreate a deleted persona | Missing active revision prevents the save |
| Two writers answer the same revision | Uniqueness guards the same sequence | One successor commits and the current revision points to that row |
| Replacement insert fails after an owner-wide delete | Delete can commit alone | Both previous personas survive rollback |

The first three failures were reproduced with the original store in memory using a controlled ordering of the original read, create, delete and save operations. The two initial reads were completed before either insert. The 27 original tests passed on that version, so they did not detect the race.

## New write rules

```mermaid
sequenceDiagram
  participant A as Worker A
  participant DB as PostgreSQL
  participant B as Worker B
  A->>DB: Read conversation C, revision 4
  Note over A: Agent works without a database lock
  B->>DB: Begin and acquire owner lock
  B->>DB: Insert fresh D at revision 0 and point to D
  B->>DB: Commit and release
  A->>DB: Begin and acquire same owner lock
  A->>DB: Is C at revision 4 still active?
  DB-->>A: No, D at revision 0 is active
  A-->>A: Reject stale result, no view published
  B->>DB: Reload
  DB-->>B: D at revision 0
```

1. **Identify the current revision.** The new active_conversations table has one primary key per owner and persona. A composite foreign key references the exact turns row. Deleting a turn clears its pointer by cascade. Replacing a pointer never deletes history.
2. **Coordinate creation.** A normal GET uses one joined read. On a miss, the server obtains the owner lock and checks again inside a transaction. Only the request that still sees no current revision creates one.
3. **Coordinate reset.** Start fresh inserts a new sequence-zero snapshot and changes the selected persona's pointer. Reset demo deletes this owner's rows for both personas and creates the replacement in one transaction. Other owners are unaffected. A failed insert rolls back the deletion.
4. **Check again after agent work.** At commit, the database must still show the same owner, persona, conversation and preceding sequence. If any differs, save returns false without inserting. Existing request-ID and sequence uniqueness checks remain. The pointer changes only when the insert succeeds.
5. **Keep the lock short.** PostgreSQL uses a transaction-scoped advisory lock keyed by the canonical owner UUID hash. Both personas share the lock because reset can clear both. Checks execute after acquiring it at READ COMMITTED on one checked-out connection. Unrelated owners can proceed independently except for possible hash collisions, which only serialize work. PGlite serializes its local transactions. Keep one PGlite process per data directory.

### Before and after

```sql
-- Before, every read chose an active conversation by timestamp.
SELECT snapshot FROM turns
WHERE owner_id=$1 AND persona=$2
ORDER BY created DESC, seq DESC LIMIT 1
```

```sql
-- After, read the specific committed revision.
SELECT snapshot FROM active_conversations
JOIN turns USING (owner_id, persona, conversation, seq)
WHERE owner_id=$1 AND persona=$2
```

```ts
// Simplified commit rule. The check and append share the owner transaction.
const current = await run(
  `SELECT 1 FROM active_conversations
   WHERE owner_id=$1 AND persona=$2 AND conversation=$3 AND seq=$4`,
  [owner, state.persona, state.conversation, state.seq - 1],
)
return current.length > 0 && append(run, owner, state, request, metrics)
```

## Files changed

| File | Change |
|---|---|
| [backend/store.ts](../../backend/store.ts) | Transaction helper, locked startup, initial backfill, joined read, getOrCreate, reset and guarded append |
| [backend/server.ts](../../backend/server.ts) | Route first views and resets through the store. Retain preflight checks, local busy response and streaming protocol |
| [tests/concurrency.test.mjs](../../tests/concurrency.test.mjs) | Five common regression tests and an additional PostgreSQL legacy-startup test with independent pools |
| [tests/portal.test.mjs](../../tests/portal.test.mjs) | Persist valid preceding revisions before testing case submission, VPN, checkpoint resume and findings |
| [tests/draft.test.mjs](../../tests/draft.test.mjs) | Initialize stored conversations and save consecutive revisions for older-draft checks |
| [README](../../README.md), [tracker](10-progress-tracker.md) and this report with PDF | Upgrade, test and decision record |

The application still returns HTTP 409 for stale input before streaming. If a reset wins after headers are sent, the old stream ends with the existing error record and no stale view. The customer can reload. There are no changes to the frontend, agent, model tools, prompts, knowledge bundle, consent handling, dependency versions or Compose configuration.

## Evidence

All checks used temporary files, synthetic UUIDs and mock or fixture responses. Node 26.13.1 on Windows ran the tests. The Docker PostgreSQL 17 Alpine instance used temporary storage and an ephemeral loopback port. The test container was removed after verification. The results below are from the final run on the merged code.

| Check | Result |
|---|---|
| Original `npm test` | 27 passed, 0 failed before the race fix. The portal with checkpoint resume had 29 passing before the merge |
| `npm run build` | TypeScript and Vite production build passed in the isolated copy |
| Updated `npm test` | 34 passed, 0 failed, 0 skipped. The 29 existing tests plus five concurrency tests |
| `node --test tests/concurrency.test.mjs` with isolated PORTAL_TEST_POSTGRES | 6 passed, 0 failed. Includes the five shared tests also exercised by npm test |
| Parallel store reads | 16 first views, one ID and one row |
| PostgreSQL migration | Two pools started concurrently. Three synthetic legacy rows preserved. Newer conversation won over an older higher sequence. Equal timestamps used sequence |
| Revision rules | One concurrent successor. Reused request ID and skipped sequence refused. A future timestamp on the old conversation could not defeat reset |
| Reset rollback | A test-only constraint forced insert error 23514. Both prior personas survived. A subsequent write succeeded on both database engines |
| HTTP integration | 24 simultaneous GETs across two Node workers shared one ID. Reset during mock inference produced a terminal error without a stale view. Old input returned 409. Two competing turns yielded one winning revision. A third process read the same view |
| Browser smoke | Passed with an installed Playwright Chromium build via CHROMIUM_PATH because the bundled Playwright browser version was absent. Desktop VPN, picker, guidance, review, send, reload, engineer reply, mobile error and unknown-code flows ran against temporary in-memory storage with mock responses and synthetic dashboard access. |

The multi-process HTTP exercise used a temporary runner and the real server entry point. The permanent store suite uses a second independently loaded PostgreSQL pool. To repeat it, use a disposable PostgreSQL database with permission to create a schema, set PORTAL_TEST_POSTGRES privately, then run the test command above. It creates a unique schema and drops that schema on teardown. With the variable unset it runs in memory. To repeat the HTTP exercise, start two mock workers on separate unused loopback ports sharing a disposable database. Send the same synthetic portal cookie on all requests. Race first views, start an OS-APPS-40017 turn, wait for its first progress record, then reset from the other worker. Assert the stream and reload results above. Repeat with two turns on the fresh revision and verify one saved successor.

## Deployment and rollback

- **Before deployment** — back up the database, verify restore on a separate copy and drain every old writer. Do not mix builds. Older workers write snapshots without maintaining the new pointer.
- **Upgrade** — rebuild the standalone service, retaining its original storage. The first upgraded startup creates active_conversations and populates it inside a single transaction. PostgreSQL startup uses a separate advisory lock. Selection preserves the old created-descending, sequence-descending order and uses descending conversation UUID only to break exact ties. Existing turns and snapshots are unchanged. The one-time selection can scan and sort existing history. Schedule capacity for this. Normal restarts skip backfill.
- **Verification** — confirm successful startup, then verify synthetic owner isolation, reload, fresh start and a competing save in staging. Compare counts of distinct owner/persona pairs and active rows using aggregate checks. Do not reset a customer account for verification.
- **Rollback** — stop all writers first. If startup failed, the schema transaction rolls back. After successful deployment, retain a backup of both tables and compare the active pointers with what the prior timestamp-based reader would select before reverting. Resolve discrepancies before reopening traffic. The old build ignores the pointer table. If it writes anything, a later upgrade must rebuild pointers from reconciled history under maintenance before accepting traffic. Automatic startup backfills only on first table creation. Never erase the turns table or the volume.

## Remaining limits

- The guarantee starts with an established owner cookie. Two requests that arrive before either has a cookie may receive separate owners. Already-open tabs do not synchronize their display automatically. A response valid at read time can still arrive after a later reset. The server rejects stale writes.
- Separate workers can still perform redundant inference before one wins. Lost acknowledgments and automatic retry reconciliation remain B02. No changes were made to provider costs or retry policy.
- Existing ambiguous history cannot reveal which previously competing tab the customer intended to retain. The migration selects deterministically and preserves every saved revision.
- These checks establish specific concurrency outcomes. They do not measure production throughput or establish full whiteboard pixel parity. No paid calls or real customer data were used.
