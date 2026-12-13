---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_gen_10001/"}]
---

# OS-MABS-GEN-10001

## Error Message

`Your app wasn’t generated because we couldn’t fetch its dependencies from the repository server {0}. Please check your access to this repository and try again.`

## Cause

Generating the Android application package failed due to a misconfiguration when fetching artifacts from the maven repositories.

## Impact

The Android application package can't be generated.

## Recommended action

Check the build logs on Service Center and confirm if any of the plugins are failing to fetch the dependency from the maven repository.

Learn more about generating mobile apps and how to get the build logs [here](https://success.outsystems.com/Documentation/11/Delivering_Mobile_Apps/Generate_and_Distribute_Your_Mobile_App#download-mobile-app-build-logs).

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-GEN-10001).
