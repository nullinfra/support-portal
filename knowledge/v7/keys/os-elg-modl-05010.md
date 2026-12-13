---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/external_libraries_sdk_errors/os_elg_modl_05010/"}]
---

# OS-ELG-MODL-05010

## Error message

`The struct decorated with OSStructure '<StructName>' is not public.`

## Cause

The error occurs because the struct decorated with the `OSStructure` attribute isn't defined with the `public` access modifier.

## Impact

You must fix this error in your C# project before you can publish the external library. Once you've fixed it, you must create and upload a new ZIP file.

## Recommended action

Make the struct public.

For example, suppose you have the following code with a non-public struct decorated with `OSStructure`:

    [OSStructure(Name = "MyStructure")]
    struct MyStructure
    {
        public int Value;
    }

To resolve the error, change the access modifier of the `MyStructure` struct to `public`:

    [OSStructure(Name = "MyStructure")]
    public struct MyStructure
    {
        public int Value;
    }

Now the struct is public, and the error should be resolved.

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-ELG-MODL-05010).
