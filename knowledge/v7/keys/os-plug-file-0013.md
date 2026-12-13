---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_file_0013/"}]
---

# OS-PLUG-FILE-0013

## Error message

`METHOD_NAME` failed with: `ERROR_DETAILS`.

## Platform

iOS and Android

## Cause

An unexpected error occurred during the execution of the filesystem operation. This is a catch-all error that surfaces when the underlying native operation fails for a reason not covered by the more specific error codes (OS-PLUG-FILE-0005 through OS-PLUG-FILE-0012). The error message will include native error details that can help diagnose the root cause.

Common underlying causes include:

* Insufficient available storage on the device.
* Operating system restrictions preventing the operation.
* Unexpected filesystem state (for example, a partially written file or a corrupted directory).

## Impact

The requested filesystem operation won't be executed.

## Recommended action

Check the `ERROR_DETAILS` portion of the error message for more information about the specific failure. Based on those details:

* If storage is the issue, guide the user to free up space on the device.
* If the issue appears to be a transient OS or permission problem, retry the operation.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FILE-0013).
