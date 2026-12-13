---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_kstr_0003/"}]
---

# OS-PLUG-KSTR-0003

## Error message

One or more parameters passed to a function are not valid.

## Platform

iOS

## Cause

The iOS Keychain API returned an `errSecParam` status, indicating that one or more parameters passed to the Keychain query are invalid. This can occur when the `service` (store name) or `key` values contain characters or formats not accepted by the Keychain API.

## Impact

The requested Keystore operation cannot be performed.

## Recommended action

Check the `service` (store name) and `key` values used in the plugin operation. Ensure they are non-empty Text values with valid characters. Avoid using special characters or excessively long strings.

If the problem persists, open a support case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-KSTR-0003).
