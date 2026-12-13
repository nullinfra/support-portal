---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/external_libraries_sdk_errors/os_elg_modl_05020/"}]
---

# OS-ELG-MODL-05020

## Error message

`The name: '<Name>' is not supported as it begins with a number.`

## Cause

The error occurred because the specified name starts with a number, which isn't supported.

## Impact

You must fix this error in your C# project before you can publish the external library. Once you've fixed it, you must create and upload a new ZIP file.

## Recommended action

To solve this issue, change the name to begin with a letter instead of a number. For example, if the name is `123InvalidName`, rename it to `ValidName123` or another suitable name that starts with a letter.

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-ELG-MODL-05020).
