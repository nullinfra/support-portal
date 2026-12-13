---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/external_libraries_sdk_errors/os_elg_modl_05028/"}]
---

# OS-ELG-MODL-05028

## Error message

`The file <FileName> can not be uncompressed.`

## Cause

The file contained in the compressed high code package can't be uncompressed.

## Impact

You must fix this error in your C# project before you can publish the external library. Once you've fixed it, you must upload the new ZIP file.

## Recommended action

* Ensure that the compressed folder only contains the necessary assemblies and not the entire source code of your dotnet solution.
* If the file isn't necessary for your high code package, remove it. If the file is necessary, or the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-ELG-MODL-05028).
