---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/context_service_errors/os_ctxs_40303/"}]
---

# OS-CTXS-40303

## Error message

```
Caller tenant does not match request tenant.
```

## Cause

The tenant in the authentication token doesn't match the tenant scope of the request. Your MCP host is the AI application you work in, such as Claude Code, Cursor, or AWS Kiro. This error happens when your MCP host is signed in to one tenant but the request targets resources owned by a different tenant.

## Impact

The Context Service rejected the request without processing it.

## Recommended action

Verify that your MCP host is signed in to the same tenant that owns the resources you're querying. Sign in to the correct tenant and retry the request.
