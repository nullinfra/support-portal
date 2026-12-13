---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_file_0010/"}]
---

# OS-PLUG-FILE-0010

## Error message

Directory at `PATH` already exists, cannot be overwritten.

## Platform

iOS and Android

## Cause

An attempt was made to create a directory at a path where a directory already exists. The `CreateDirectory` operation does not overwrite existing directories. This error also occurs in copy and rename operations when the destination path already points to an existing directory.

## Impact

The directory creation, copy, or rename operation won't be executed.

## Recommended action

Check whether a directory already exists at the target path before attempting to create it:

* If the directory already existing is an acceptable state for your use case, catch this specific error and treat it as a non-failure scenario.
* If you intend to replace the directory, delete it first using `DeleteDirectory` before recreating it.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FILE-0010).
