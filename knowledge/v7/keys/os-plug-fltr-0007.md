---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_fltr_0007/"}]
---

# OS-PLUG-FLTR-0007

## Error message

Operation failed because file does not exist.

## Platform

iOS and Android

## Cause

The file specified in the upload operation doesn't exist at the provided path. This typically happens when the file path is incorrect, the file was deleted after the path was obtained, or the file was never created.

## Impact

The file transfer operation fails. The upload can't proceed without the source file.

## Recommended action

Verify the file exists at the specified path before initiating the upload. Check that the file path is correct and the file hasn't been moved or deleted.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLTR-0007).
