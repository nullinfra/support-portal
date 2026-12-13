---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/context_service_errors/os_ctxs_40401/"}]
---

# OS-CTXS-40401

## Error message

```
Resource not found.
```

## Cause

The Context Service couldn't find a resource that matches the request. Common reasons are a stale or incorrect identifier, a resource that lives in a different stage, or a resource that no longer exists.

## Impact

The Context Service returned no data for the request.

## Recommended action

Verify the resource identifier in your prompt. Confirm the resource exists in the stage you're targeting. If the identifier is correct and the resource exists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-CTXS-40401).
