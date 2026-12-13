---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_file_0012/"}]
---

# OS-PLUG-FILE-0012

## Error message

Cannot delete directory with children; received recursive=false but directory has contents.

## Platform

iOS and Android

## Cause

An attempt was made to delete a directory that still contains files or subdirectories, but `Recursive=False` was passed to the `DeleteDirectory` operation. The plugin refuses to delete a non-empty directory without explicit confirmation via the recursive flag, in order to prevent accidental data loss.

## Impact

The directory deletion operation won't be executed. The directory and all its contents remain unchanged.

## Recommended action

Choose the approach that suits your use case:

* To delete the directory along with all its contents, call `DeleteDirectory` with `Recursive=True`.
* To delete only an empty directory, first delete all files and subdirectories within it individually before calling `DeleteDirectory`.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FILE-0012).
