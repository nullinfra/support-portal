---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/external_libraries_sdk_errors/os_elg_modl_05002/"}]
---

# OS-ELG-MODL-05002

## Error message

`No OSInterface found in your file. Make sure only one interface decorated with OSInterface is defined.`

## Cause

There is no interface with the `OSInterface` attribute in the project code.

## Impact

You must fix this error in your C# project before you can publish the external library. Once you've fixed it, you must create and upload a new ZIP file.

## Recommended action

Make sure there's a public interface with the `OSInterface` attribute in your project code. For example:

    [OSInterface(Name = "MyLibrary", Description = "A sample library")]
    public interface IMyLibrary
    {
        [OSAction(Description = "A sample action")]
        void MyAction();
    }

Implement this interface in a public class with a public parameterless constructor:

    public class MyLibrary : IMyLibrary
    {
        public void MyAction()
        {
            // Your action implementation
        }
    }

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-ELG-MODL-05002).
