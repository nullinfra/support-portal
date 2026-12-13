---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/errors/change_target_directory_error/"}]
---

# Change target directory error

## Error message

You must change the target directory of the _resource_name_ before deploying, as it can't be located at the _directory_name_ system resource directory.

## Cause

You specified an invalid target directory for a resource in your module. This target isn't valid because it's a system-level resource directory.

## Recommended action

In Service Studio, change the target directory of the specified resource to a directory that isn't a system resource directory.

To change the resource target:

1. Go to the **Data** tab > **Resources**.

1. Select the resource you want to change.

1. In the **properties pane**, change the target directory to one that isn't a system resource directory.
