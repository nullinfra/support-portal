---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_flvw_0006/"}]
---

# OS-PLUG-FLVW-0006

## Error message

Path of the file to open is either null or empty.

## Platform

iOS and Android

## Cause

The file path parameter passed to the plugin was provided as an empty Text.

## Impact

The document cannot be opened.

## Recommended action

Ensure a valid, non-empty file path is passed to the plugin action. Check the logic that builds or retrieves the file path and confirm it is populated before invoking the File Viewer action.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLVW-0006).
