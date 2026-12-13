---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_fltr_0011/"}]
---

# OS-PLUG-FLTR-0011

## Error message

The operation failed with an error.

## Platform

iOS, Android, and PWA

## Cause

An unexpected error occurred that isn't covered by a more specific error code. This is a catch-all error that can be triggered by I/O errors, failures to create the destination directory for downloaded files, errors during the transfer stream, or other internal library errors.

## Impact

The file transfer operation fails.

## Recommended action

Check the `exception` field in the error object for more details about the underlying error. Review device logs for additional context.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLTR-0011).
