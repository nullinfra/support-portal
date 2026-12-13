---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_plf_50001/"}]
---

# OS-MABS-PLF-50001

## Error message

`There was an issue in the connection to a server. This might be caused by a server downtime.`

## Cause

The application package generation failed due to an issue when trying to download some external dependencies, while MABS was bootstrapping the base cordova project with OutSystems native shell.

## Impact

Users can't generate the application package.

## Recommended action

Try to repeat the operation and check the build logs on Service Center.

Learn more about generating mobile apps and how to get the build logs [here](https://success.outsystems.com/Documentation/11/Delivering_Mobile_Apps/Generate_and_Distribute_Your_Mobile_App#download-mobile-app-build-logs).

If the problem persists, create a case with [OutSystems
support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-PLF-50001).
