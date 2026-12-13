---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/external_libraries_sdk_errors/os_elg_modl_05029/"}]
---

# OS-ELG-MODL-05029

## Error message

`The package was compressed using an unsupported compression method: <CompressionMethodName>`

## Cause

The high code package was compressed using an unsupported compression method.

## Impact

You must fix this error in your C# project before you can publish the external library. Once you've fixed it, you must upload the new ZIP file.

## Recommended action

Use either the 'Deflated' or 'Stored' compression method whenever you're compressing your high code packages.

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-ELG-MODL-05027).
