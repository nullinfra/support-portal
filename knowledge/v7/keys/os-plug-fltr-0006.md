---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_fltr_0006/"}]
---

# OS-PLUG-FLTR-0006

## Error message

Unable to perform operation, user denied permission request.

## Platform

Android

## Cause

On Android, accessing the device's file system requires storage permissions. This error occurs when the user denies the permission request, causing the Android OS to throw a `SecurityException` that the plugin catches and maps to this error.

This doesn't occur on recent Android versions (Android 13 and later), where scoped storage is used and these storage permissions are no longer required.

## Impact

The file transfer operation fails. The file won't be uploaded or downloaded.

## Recommended action

Ensure the app requests storage permissions before calling file transfer operations. If the user previously denied the permission, guide them to grant it manually from the device's app settings under **Settings > Apps > `APP_NAME` > Permissions**.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLTR-0006).
