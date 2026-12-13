---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_gen_40002/"}]
---

# OS-MABS-GEN-40002

## Error message

`We couldn’t process your resources because at least one file isn’t in PNG format. Please review your image files.`

## Cause

Generating the Android application package failed because one or more resource files aren't in PNG format.

## Impact

The Android application package can't be generated.

## Recommended action

Check the build logs on Service Center to confirm which image file isn't in PNG format; remove the file or replace it with a file in PNG format.

Learn more about generating mobile apps and how to get the build logs [here](https://success.outsystems.com/Documentation/11/Delivering_Mobile_Apps/Generate_and_Distribute_Your_Mobile_App#download-mobile-app-build-logs).

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-GEN-40002
).
