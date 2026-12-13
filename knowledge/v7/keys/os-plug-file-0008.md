---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_file_0008/"}]
---

# OS-PLUG-FILE-0008

## Error message

`METHOD_NAME` failed because file at `PATH` does not exist.

## Platform

iOS and Android

## Cause

The file or directory at the specified path does not exist. This error occurs when attempting an operation (such as reading, deleting, renaming, copying, or getting the URI) on a path that hasn't been created yet or has already been deleted.

## Impact

The requested filesystem operation won't be executed.

## Recommended action

Verify that the file or directory exists at the specified path before attempting the operation:

* There's currently no dedicated client action to check for existence. The `GetMetadata` action returns this same error when the file is missing. Ensure the resource was created by a previous step before operating on it.
* If the resource is expected to be created by a previous step, ensure that step completed successfully before proceeding.
* Handle the not-found case in your application logic to provide a meaningful experience to the user.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FILE-0008).
