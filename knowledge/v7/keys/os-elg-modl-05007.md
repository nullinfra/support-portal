---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/external_libraries_sdk_errors/os_elg_modl_05007/"}]
---

# OS-ELG-MODL-05007

## Error message

`No methods found in the interface decorated with OSInterface '<InterfaceName>'.`

## Cause

The interface decorated with `OSInterface` has no methods defined in it.

## Impact

You must fix this error in your C# project before you can publish the external library. Once you've fixed it, you must create and upload a new ZIP file.

## Recommended action

Add methods to the interface decorated with `OSInterface`.

For example, suppose you have the following code with an interface decorated with `OSInterface`, but no methods are defined:

    [OSInterface(Name = "MyLibrary")]
    public interface IMyLibrary
    {
        // No methods
    }

To resolve the error, add methods to the interface:

    [OSInterface(Name = "MyLibrary")]
    public interface IMyLibrary
    {
        int Add(int a, int b);
        int Subtract(int a, int b);
    }

Now, there are methods defined in the OSInterface-decorated interface (`IMyLibrary`), and the error should be resolved.

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-ELG-MODL-05007).
