---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_upld_40018/"}]
---

# OS-MABS-UPLD-40018

## Error message

`Google Play rejected the release: <reason>`

## Cause

ODC reports this error when the Google Play Developer API rejects your app release for a reason that isn't covered by a more specific ODC error.

## Impact

ODC can't upload your app bundle build to the Google Play Console.

## Recommended action

Review the `<reason>` included in the error message to determine why Google Play rejected the release, then address it before uploading your app again.

If the problem persists, create a case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-UPLD-40018).
