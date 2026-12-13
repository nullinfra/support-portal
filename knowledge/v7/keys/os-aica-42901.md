---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/mentor_web_errors/os_aica_42901/"}]
---

# OS-AICA-42901

## Error message

```
There were too many requests to the LLM Gateway.
```

## Cause

The number of requests sent to the LLM Gateway exceeded the defined rate limits, either for your tenant or due to global capacity constraints on the underlying AI provider.

## Impact

Mentor Web can't process the request until the rate limit resets.

## Recommended action

Wait a few minutes before sending another request. Large prompts consume more tokens and can reach the limit faster, so simplify the prompt if the error recurs.
