---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/mentor_studio_errors/os_aisa_42901/"}]
---

# OS-AISA-42901

## Error message

```
Too many requests to LLM Gateway.
```

## Cause

The number of requests sent to the AI Provider service exceeded the allowed rate.

## Impact

Mentor can't process the request until the rate limit resets.

## Recommended action

Wait a few minutes before sending another request.
