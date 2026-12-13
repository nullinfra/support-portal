---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/context_service_errors/os_ctxs_40501/"}]
---

# OS-CTXS-40501

## Error message

```
Method is not supported for this resource.
```

## Cause

A caller used an HTTP method that the Context Service doesn't support on the requested resource.

## Impact

The Context Service rejected the request before processing it.

## Recommended action

Report the error to the provider of the tooling that calls the Context Service. The tooling is calling the wrong method on the Context Service. If you authored the tooling, review the Context Service API reference and align the request to the supported method.
