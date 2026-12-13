---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/mentor_studio_errors/os_aisa_42902/"}]
---

# OS-AISA-42902

## Error message

```
Too many requests per minute for this tenant.
```

## Cause

The organization exceeded the maximum number of requests per minute allowed for the AI Provider service.

## Impact

Mentor can't process requests until the per-minute rate limit resets.

## Recommended action

Wait a few minutes before sending another request. If multiple team members use Mentor at the same time, coordinate usage to stay within the rate limit.
