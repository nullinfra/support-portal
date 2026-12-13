---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_plg_50001/"}]
---

# OS-MABS-PLG-50001

## Error message

`There was an issue fetching the Cordova plugin <plugin_name> because the
connection to the server was lost. This might be caused by server downtime.`

## Cause

This error occurs when MABS loses the connection while fetching the
**&lt;plugin_name&gt;**.

## Impact

Users can't generate the application package.

## Recommended action

Check the build logs on Service Center for more details and, if possible,
validate the connection to the server hosting the plugin. Then, try to generate
your application again.

Learn more about generating mobile apps and how to get the build logs
[here](https://success.outsystems.com/Documentation/11/Delivering_Mobile_Apps/Generate_and_Distribute_Your_Mobile_App#download-mobile-app-build-logs).

If the problem persists, create a case with [OutSystems
support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-PLG-50001).
