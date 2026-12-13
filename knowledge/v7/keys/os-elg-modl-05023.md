---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/external_libraries_sdk_errors/os_elg_modl_05023/"}]
---

# OS-ELG-MODL-05023

## Error message

`The assembly <AssemblyName> is required and could not be found in your file.`

## Cause

The error occurs because your project code uses a type in an assembly that isn't included in the ZIP file.

## Impact

You must fix this error in your C# project before you can publish the external library. Once you've fixed it, you must create and upload a new ZIP file.

## Recommended action

Make sure the required assembly is included in your external library. Check:

* It's properly referenced.
* It's not marked as `PrivateAssets` in case it's a NuGet reference.
* You're [using `dotnet publish`](../odc/integrations/external-logic-readme.md#usage) and including all resulting assemblies in the ZIP file.

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-ELG-MODL-05023).
