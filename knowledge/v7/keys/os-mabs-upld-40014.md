---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_upld_40014/"}]
---

# OS-MABS-UPLD-40014

## Error message

`The Google Play Developer API isn't enabled for the service account's Google Cloud project. Enable it in the Google Cloud Console and try again.`

## Cause

ODC uses the Google Play Developer API to upload your app bundle build to the Google Play Console. This error occurs when the API isn't enabled for the Google Cloud project that owns the service account.

## Impact

ODC can't upload your app bundle build to the Google Play Console.

## Recommended action

Enable the Google Play Developer API for the service account's Google Cloud project. Then upload your app bundle build again. For more information, refer to the official Google Play Developer API documentation on how to [Enable the API](https://developers.google.com/android-publisher/getting_started#enable).

If the problem persists, create a case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-UPLD-40014).
