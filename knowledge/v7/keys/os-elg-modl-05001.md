---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/external_libraries_sdk_errors/os_elg_modl_05001/"}]
---

# OS-ELG-MODL-05001

## Error message

`File does not contain a valid compiled external library, or the compiled assembly was not built using a supported .NET version.`

## Cause

File does not contain a valid compiled external library, or the compiled assembly was not built using a supported .NET version.

## Impact

You must fix this error in your C# project before you can publish the external library. Once you've fixed it, you must create and upload a new ZIP file.

## Recommended action

Check that your project uses a [supported .NET version](../odc/integrations/external-logic-readme.md#prerequisites) and you [packaged the published project into a ZIP correctly](../odc/integrations/external-logic-readme.md).

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-ELG-MODL-05001).
