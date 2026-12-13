---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/build_ai_powered_apps/agentic_apps_in_odc/tools_and_connectors/"}]
---

# Tools and connectors

External tools extend OutSystems Developer Cloud (ODC) apps and AI agents with remote capabilities such as search, validation, or enrichment. A tool is a callable capability surfaced in ODC Studio as a server action. ODC supports two sources:

* **Custom MCP servers**: Open protocol endpoints. The platform can discover capabilities, prefill connection details, and let you import selected tools (server actions).
* **Prebuilt connectors**: Curated integrations for popular APIs (for example, SerpAPI) with a guided flow (create connection, authenticate, import tools).

Both paths produce server actions you can call in app logic or expose to agents (for example, in the `Call Agent` element). Choose a custom MCP server when you need open, portable definitions or plan to reuse across environments. Choose a prebuilt connector for faster setup and reduced protocol overhead.

Decision summary:

* Use a custom MCP server when you need extensibility, portability, or custom enterprise capabilities.
* Use a prebuilt connector when you need a supported integration quickly with minimal configuration.

## Next steps

* [Custom MCP servers](mcp-connectors.md)
* [Prebuilt connectors](prebuilt-connectors.md)
* [Unsupported structures](unsupported-structures.md)
* [Build AI-powered apps overview](intro--odc-build-ai-powered-apps.md)
