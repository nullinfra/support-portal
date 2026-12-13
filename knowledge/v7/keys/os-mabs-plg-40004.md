---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_plg_40004/"}]
---

# OS-MABS-PLG-40004

## Error message

`Couldn't install the Cordova plugin <plugin_name> due to an error in the
plugin.xml file. There's a missing Spec attribute in the Framework element
related to CocoaPods.`

## Cause

This error occurs when the provided plugin has an invalid configuration in the
iOS platform. There's a missing Spec attribute in the Framework element related
to CocoaPods.

## Impact

Users can't generate the application package.

## Recommended action

Check the build logs on Service Center for more details and after fixing the
affected plugin, try to generate your application again.

You can follow the official Cordova plugin documentation on the [plugin.xml
configurations](https://cordova.apache.org/docs/en/latest/plugin_ref/spec.html).

If the problem persists, create a case with [OutSystems
support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-PLG-40004).
