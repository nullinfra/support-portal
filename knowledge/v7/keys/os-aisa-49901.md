---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/mentor_studio_errors/os_aisa_49901/"}]
---

# OS-AISA-49901

## Error message

```
Conversation was cancelled.
```

## Cause

Mentor cancelled the conversation before finishing the request. This happens when you close the chat window or navigate away while Mentor is still responding.

## Impact

The current request wasn't processed. No changes were applied to the app.

## Recommended action

Start a new conversation and resend the request.
