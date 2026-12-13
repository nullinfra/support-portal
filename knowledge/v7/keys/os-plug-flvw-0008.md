---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_flvw_0008/"}]
---

# OS-PLUG-FLVW-0008

## Error message

Could not open the document.

## Platform

iOS and Android

## Cause

A generic error occurred while attempting to open the document. Possible causes include a corrupted file, an unsupported file format, or an unexpected system error.

## Impact

The document cannot be opened.

## Recommended action

Implement a retrying mechanism to try to open the file a second time. Re-create or re-download the file again and attempt opening it with the File Viewer Plugin again.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLVW-0008).
