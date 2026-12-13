---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/mentor_studio_errors/"}]
---

# Mentor Studio errors

Mentor Studio brings conversational AI into ODC Studio. You describe goals in natural language, and Mentor analyzes the app model, plans the change, and applies it after you review the implementation plan. The errors on these pages cover failures across the Mentor Studio service, the AI Provider service that powers it, and the conversation state that tracks each session.

For a feature overview, refer to [AI development in Mentor Studio](../studios-and-getting-started/how-it-works.md). For the modification flow these errors apply to, refer to [Architecture](../architecture-and-quality/architecture--odc-agentic-development.md).

## Error sources

The error codes group into three categories based on where the failure occurs.

* **Mentor Studio service.** Errors during connection setup, request processing, or app model retrieval.
* **AI Provider service.** Errors from the underlying language model service, including rate limits, usage caps, and upstream outages.
* **Conversation state.** Errors that result from the dialog reaching a limit or transitioning into an unsupported state.

Use the error code to locate the error message. Then use the information to understand the cause and impact. To resolve the error, follow the recommended action.
