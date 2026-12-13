---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_plg_40001/"}]
---

# OS-MABS-PLG-40001

## Error message

`Invalid Cordova plugin <plugin_name>.`

## Cause

This error occurs when the identifier, URL, or resource provided in the
extensibility configurations isn't a valid Cordova plugin. One usual issue is
that the plugin is missing a package.json.

## Impact

Users can't generate the application package.

## Recommended action

Check the build logs on Service Center for more details and after fixing it,
try to generate your application again.

You can follow this documentation on [how to use Cordova
plugins](https://success.outsystems.com/Documentation/11/Extensibility_and_Integration/Mobile_Plugins/Using_Cordova_Plugins).

If the problem persists, create a case with [OutSystems
support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-PLG-40001).
