---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_flvw_0005/"}]
---

# OS-PLUG-FLVW-0005

## Error message

The URL you are trying to open is malformed - `URL`.

## Platform

iOS and Android

## Cause

The URL provided to open or download the document is not a valid URL. This can be caused by typos, a missing protocol (such as `https://`), incorrect encoding, or passing a local file path instead of a URL.

## Impact

The document cannot be opened or downloaded from the given URL.

## Recommended action

Verify the URL is properly formatted (for example, `https://example.com/document.pdf`). Check for typos, missing protocol, or encoding issues in the URL value being passed to the plugin action.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLVW-0005).
