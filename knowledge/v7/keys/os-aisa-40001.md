---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/mentor_studio_errors/os_aisa_40001/"}]
---

# OS-AISA-40001

## Error message

```
The maximum length for this conversation was reached. You can start a new conversation, but current progress will be lost.
```

## Cause

The conversation with Mentor exceeded the maximum context length supported by the underlying AI model. Working with large applications or long conversations increases the chance of reaching this limit.

## Impact

Mentor can't process additional prompts in the current conversation.

## Recommended action

Start a new conversation. To avoid reaching the context limit, break complex requests into smaller, focused prompts and start new conversations between unrelated tasks.
