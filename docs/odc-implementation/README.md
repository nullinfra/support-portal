# ODC implementation

What has actually been built in OutSystems Developer Cloud (ODC) to call the repository's ReAct agent over A2A, and how to resume it. The plan and the research behind it are in [../odc-study/A2A-ReAct-agent-in-ODC.md](../odc-study/A2A-ReAct-agent-in-ODC.md). This folder records what was done, not what was planned.

## How it fits together

```
Browser ─► SupportPortalTesttestapp (Reactive Web App, screen Chat)
             │ server action GenerateAgentResponse → service action CallSupportPortalTest(UserInput, SessionId) → Response
             ▼
           SupportPortalTest (agentic app)
             │ AgentFlow → Call Agent (action calling) → AskKnowledgeAgent → SendMessage
             ▼  A2A 0.3.0, JSON-RPC over HTTPS, header X-API-Key
           Portal connection OutSystemsKnowledgeAgent
             ▼  Cloudflare quick tunnel
           This machine: backend/a2a.ts on 127.0.0.1:4200 → runAgent (ReAct) → DeepSeek + knowledge/v7
```

## Status

| Part | State | Record |
|---|---|---|
| Local A2A server and tunnel | Working, live mode | [local-a2a-server.md](local-a2a-server.md) |
| Portal A2A connection | Working, tested for Development | [portal-connection.md](portal-connection.md) |
| Agentic app SupportPortalTest | Working, tested in Test agent | [agentic-app-SupportPortalTest.md](agentic-app-SupportPortalTest.md) |
| Web app SupportPortalTesttestapp | Working: 60 s timeouts, one server call per message, safe Markdown (bold, links, escaping tested) | [web-app-SupportPortalTesttestapp.md](web-app-SupportPortalTesttestapp.md) |
| Mentor prompts and the changes Mentor reported | Ongoing | [mentor-log.md](mentor-log.md) |

## Working rules

- Every Mentor prompt ends with this request, and Mentor's answer goes into [mentor-log.md](mentor-log.md):

  > When you're done, list exactly what you changed: every element you added, modified or deleted, with its name and where it is, every property you changed with its old and new value, and anything you could not do or left unchanged.

- Keep secrets out of this folder. The A2A API key lives only in the local `.env` and in the Portal connection.
- Mark anything not confirmed in ODC as **unconfirmed**.

## Open items

- The web app's Chat screen allows anonymous access, so anyone with its URL can use the agent while the tunnel is up.
- The quick tunnel's address changes whenever `cloudflared` restarts, and the Portal connection URL must then be updated. A fixed address needs a named tunnel or a hosted container.
- `"blocking": false` from ODC is answered synchronously. This works while answers take a few seconds. It hasn't been tested with slow answers.
- The A2A server, its tests and these docs are committed on branch `a2a-odc` and pushed to GitHub (origin/a2a-odc, 15 Dec 2026).
