---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_fltr_0005/"}]
---

# OS-PLUG-FLTR-0005

## Error message

URL to connect to is either null or empty

or

Invalid server URL was provided - `URL`

## Platform

iOS, Android, and PWA

## Cause

The server URL provided to the file transfer operation is either empty or has an invalid format. The plugin validates the URL before attempting the connection and returns this error when the value is missing or can't be parsed as a valid URL.

## Impact

The file transfer operation doesn't execute.

## Recommended action

Verify the server URL is a valid, non-empty Text value before calling the file transfer method. Ensure the URL starts with `http://` or `https://` and follows the correct format (for example, `https://example.com/upload`).

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLTR-0005).
