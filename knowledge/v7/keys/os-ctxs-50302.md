---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/context_service_errors/os_ctxs_50302/"}]
---

# OS-CTXS-50302

## Error message

```
Claims Agent Service is not reachable.
```

## Cause

The Context Service can't reach an upstream service it relies on to authorize each request. The dependency is temporarily unreachable.

## Impact

The Context Service can't authorize requests until the dependency becomes reachable.

## Recommended action

Wait a few minutes and try again. If the issue continues, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-CTXS-50302).
