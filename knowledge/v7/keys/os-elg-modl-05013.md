---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/external_libraries_sdk_errors/os_elg_modl_05013/"}]
---

# OS-ELG-MODL-05013

## Error message

`No public properties/fields found in the struct decorated with OSStructure '<StructureName>'.`

## Cause

The error occurs because there are no public properties or fields in the struct decorated with the `OSStructure` attribute.

## Impact

You must fix this error in your C# project before you can publish the external library. Once you've fixed it, you must create and upload a new ZIP file.

## Recommended action

Add at least one public property or field to the struct.

For example, suppose you have the following code with a struct that has no public properties or fields:

    [OSStructure(Name = "MyStructure")]
    public struct MyStructure
    {
        private int PrivateValue;
    }

To resolve the error, add a public property or field to the struct:

    [OSStructure(Name = "MyStructure")]
    public struct MyStructure
    {
        private int PrivateValue;
        public int PublicValue;
    }

Now the struct has a public property/field, and the error should be resolved.

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-ELG-MODL-05013).
