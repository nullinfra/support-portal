---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_upld_50005/"}]
---

# OS-MABS-UPLD-50005

## Error message

`Failed to provide app identifier as the package name for upload to Google Play Console.`

## Cause

ODC uses the Google Play Developer API associated with your Google Cloud service account to upload app bundle builds to the Google Play Console. The API requires a package name that maps to the app identifier assigned to the app bundle build. This error occurs when ODC has failed to provide the app identifier to that API because of an internal issue.

## Impact

ODC can't upload your app bundle build to the Google Play Console.

## Recommended action

* Check that an app identifier / app ID has been assigned to the app bundle build that was used in the upload attempt.
* Create a new app bundle build configured with an app identifier corresponding to the package name for the app in the Google Play Console that the Google Cloud service account has permissions to release to.
* Attempt to upload the new app bundle build to the Google Play Console.

If the problem persists, create a case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-UPLD-50005).
