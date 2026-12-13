---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/external_libraries_sdk_errors/os_elg_modl_05012/"}]
---

# OS-ELG-MODL-05012

## Error message

`The property/field decorated by OSIgnore '<ParameterName/StructureFieldName>' in struct '<StructureName>' is not public.`

## Cause

The error occurs because a property or field decorated with the `OSIgnore` attribute in the struct isn't defined with the `public` access modifier.

## Impact

You must fix this error in your C# project before you can publish the external library. Once you've fixed it, you must create and upload a new ZIP file.

## Recommended action

Make the property or field public.

For example, suppose you have the following code with a non-public field decorated with `OSIgnore`:

    [OSStructure(Name = "MyStructure")]
    public struct MyStructure
    {
        [OSIgnore]
        int IgnoredValue;
    }

To resolve the error, change the access modifier of the `IgnoredValue` field to `public`:

    [OSStructure(Name = "MyStructure")]
    public struct MyStructure
    {
        [OSIgnore]
        public int IgnoredValue;
    }

Now the field is public, and the error should be resolved.

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-ELG-MODL-05012).
