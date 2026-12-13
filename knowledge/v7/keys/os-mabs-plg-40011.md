---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_plg_40011/"}]
---

# OS-MABS-PLG-40011

## Error message

`Couldn't install the Cordova plugin <plugin_name> due to an issue with the
plugin specification. Check the plugin name, version, and URL in both the
plugin.xml and package.json files.`

## Cause

This error occurs when the plugin **&lt;plugin_name&gt;** isn't well defined.

## Impact

Users can't generate the application package.

## Recommended action

Check the build logs on Service Center for more details and verify the plugin
name, version, and URL in both the plugin.xml and package.json files. After fixing
it, try to generate your application again.

If the problem persists, create a case with [OutSystems
support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-PLG-40011).
