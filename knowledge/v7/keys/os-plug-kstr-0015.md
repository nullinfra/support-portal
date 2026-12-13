---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_kstr_0015/"}]
---

# OS-PLUG-KSTR-0015

## Error message

There was an error accessing the KeyStore.

## Platform

Android

## Cause

An unexpected error occurred while reading from or writing to the Android encrypted storage (`EncryptedSharedPreferences`). This can happen due to a corrupted encryption key in the Android Keystore, a hardware security module issue, or an unexpected Android system state that prevents access to the encrypted storage.

## Impact

The requested Keystore operation (`set`, `get`, or `remove`) cannot be performed.

## Recommended action

Try the operation again. If the error occurs consistently, it may indicate corruption in the encrypted storage. In that case, clearing the app's data in **Settings > Apps > `APP_NAME` > Storage > Clear Data** may resolve the issue. Replace `APP_NAME` with the name of your app. Note that clearing the app's data will result in the loss of all data stored by the Keystore plugin.

If the problem persists, open a support case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-KSTR-0015).
