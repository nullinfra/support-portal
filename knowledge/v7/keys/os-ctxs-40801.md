---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/context_service_errors/os_ctxs_40801/"}]
---

# OS-CTXS-40801

## Error message

```
Search not ready after all attempts.
```

## Cause

The Context Service search backend didn't respond within the retry budget. This can happen on the first query after an idle period while the search backend warms up.

## Impact

The search request returned no results.

## Recommended action

Wait a few seconds and send the same request again. If the issue continues after several minutes, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-CTXS-40801).
