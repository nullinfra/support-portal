---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/context_service_errors/os_ctxs_42201/"}]
---

# OS-CTXS-42201

## Error message

```
Failed to process input data.
```

## Cause

The Context Service received a well-formed request but couldn't process the input it contained. Common reasons are malformed search input, unsupported query syntax, or input that exceeds size limits.

## Impact

The Context Service didn't process the request and returned no data.

## Recommended action

Refine the prompt or query you sent to the agent. Shorter, more specific queries are more likely to succeed. If the input looks valid, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-CTXS-42201).
