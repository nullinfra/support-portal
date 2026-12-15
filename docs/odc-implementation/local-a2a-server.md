# Local A2A server and tunnel

## What runs

| Piece | Detail |
|---|---|
| Server | [backend/a2a.ts](../../backend/a2a.ts), started with `npm run a2a` or `node --env-file-if-exists=.env backend/a2a.ts` |
| Address | `127.0.0.1:4200`, endpoints `GET /.well-known/agent-card.json` and `POST /a2a` |
| Protocol | A2A 0.3.0, JSON-RPC: `message/send`, `tasks/get`, `tasks/cancel` |
| Agent | `runAgent` with `prompts/system.md` + `prompts/v7.md`, at most 8 steps and 40 s per question |
| Auth | Header `X-API-Key`, value `A2A_API_KEY` in `.env` |
| Card address | `A2A_PUBLIC_URL` is empty, so the card takes its address from the tunnel's forwarded headers |
| Tunnel | Cloudflare quick tunnel, `%LOCALAPPDATA%\cloudflared\cloudflared.exe` (version 2026.12.0, signature verified as Cloudflare, Inc.) |
| Tests | [tests/a2a.test.mjs](../../tests/a2a.test.mjs), 8 tests. Full suite: 60 passing |

## `.env` settings (names only)

`A2A_API_KEY`, `A2A_PUBLIC_URL` (empty), `A2A_PORT=4200`, `A2A_ECHO=0`, `A2A_ECHO_DELAY_MS=0`, `A2A_BUDGET_MS=40000`, `A2A_MAX_STEPS=8`. Live mode also uses `DEEPSEEK_API_KEY` and `DEEPSEEK_MODEL`.

## Restart after a reboot or a closed session

1. `npm run a2a` in the repo folder.
2. `%LOCALAPPDATA%\cloudflared\cloudflared.exe tunnel --url http://127.0.0.1:4200`, then copy the `https://….trycloudflare.com` address it prints.
3. In ODC Portal, open the connection `OutSystemsKnowledgeAgent`, replace the URL, then **Get details**, **Test connection** and **Save**.

## What ODC sends (observed 14 Dec 2026)

- User agent `python-httpx/0.28.1`, no `A2A-Version` header.
- `params.configuration`: `{"acceptedOutputModes": [], "blocking": false}`.
- Connection tests (Test connection, Apply to all stages, Save) each send one `message/send` with a 3-character text, no `taskId` and no `contextId`.
- Calls from the agent send `taskId` (a new GUID each time) and `contextId` (the agent session).

## Measured

| Date | Call | Time | Steps | Pages read |
|---|---|---|---|---|
| 14 Dec | curl through the tunnel: OS-APPS-40017 | 3.1 s | 3 | 2 |
| 14 Dec | ODC Test agent: OS-APPS-40017 | 3.5 s | 3 | 2 |
| 15 Dec | ODC Test agent: "ARE YOU SURE?" follow-up, same context | 6.6 s | 3 | 3 |
| 15 Dec | Web app: OS-APPS-40017 | 3.0 s | 3 | 2 |
