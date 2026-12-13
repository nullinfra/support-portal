---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_flvw_0007/"}]
---

# OS-PLUG-FLVW-0007

## Error message

URL to open is either null or empty.

## Platform

iOS and Android

## Cause

The URL parameter passed to the plugin was provided as an empty Text.

## Impact

The document cannot be opened or downloaded.

## Recommended action

Ensure a valid, non-empty URL is passed to the plugin action. Check the logic that builds or retrieves the URL and confirm it is populated before invoking the File Viewer action.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLVW-0007).
