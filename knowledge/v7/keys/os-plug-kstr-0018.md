---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_kstr_0018/"}]
---

# OS-PLUG-KSTR-0018

## Error message

Not running on device. Will fallback to browser local storage but unencrypted.

## Platform

Web

## Cause

The Keystore plugin detected the app is running in a web browser instead of on a mobile device. Because native secure storage is not available in this context, the plugin falls back to the browser's local storage, which stores data without encryption.

## Impact

Data is stored in unencrypted browser local storage instead of the device's secure keystore. Sensitive information stored this way may be exposed.

## Recommended action

Avoid storing sensitive data when the app is running in a web browser context. Use the `CheckKeyStorePlugin` action to detect this scenario and handle it appropriately in your app logic, for example by warning the user or disabling features that depend on secure storage.

If the problem persists, open a support case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-KSTR-0018).
