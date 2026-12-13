---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_upld_50004/"}]
---

# OS-MABS-UPLD-50004

## Error message

`The Google Play Developer API encountered an internal error. Try again.`

## Cause

ODC uses the Google Play Developer API associated with your Google Cloud service account to upload app bundle builds to the Google Play Console. This error occurs when that API returns a server error, times out, rate-limits the request, or when the upload fails without a specific reason from Google.

## Impact

ODC can't upload your app bundle build to the Google Play Console.

## Recommended action

Upload your app again. If the problem persists, create a case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-UPLD-50004).
