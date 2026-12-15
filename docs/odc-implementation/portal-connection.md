# Portal connection: OutSystemsKnowledgeAgent

Created in ODC Portal under **Integrate › Connections › Create connection › A2A**.

| Field | Value |
|---|---|
| Name | `OutSystemsKnowledgeAgent` |
| URL | Current Cloudflare quick-tunnel address. It changes on every tunnel restart (see [local-a2a-server.md](local-a2a-server.md)) |
| Agent card read | Provider organization "Support portal pilot", version 1.0.0, skill "Answer an OutSystems question" |
| Authentication | API key - apiKey |
| Key location | Header |
| Key name | `X-API-Key` |
| API key | Value of `A2A_API_KEY` in the local `.env`. Not recorded here |
| Test connection | Successful for stage Development (14 Dec 2026) |
| Apply to all stages | **Unconfirmed** |
| Saved | Yes. The generated action was found in Studio |

## Generated action

`SendMessage` (server action), source `OutSystemsKnowledgeAgent`, description "Sends messages to agent 'OutSystems Knowledge Agent'…".

| Direction | Parameters |
|---|---|
| Inputs | `TaskId`, `ContextId`, `UserMessage` (structure with a text content field) |
| Outputs | `Id`, `Status`, `Content` (the reply text), `Context` (structure) |

Another connection in the organization, **Partner Deal Reg Connection**, also exposes a `SendMessage` with a similar description. It belongs to a different agent, so don't use it here.
