---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_kstr_0005/"}]
---

# OS-PLUG-KSTR-0005

## Error message

No Keychain is available. A restart may be needed.

## Platform

iOS

## Cause

The iOS Keychain API returned an `errSecNotAvailable` status, indicating the Keychain is temporarily inaccessible. This commonly occurs when the device has recently started but the user has not yet unlocked it for the first time (before first unlock), which is a state where the Keychain is protected and unavailable to apps.

## Impact

The requested Keystore operation cannot be performed.

## Recommended action

Ensure the device is fully unlocked before using the Keystore plugin. If the error occurs after the first unlock, restart the device and try again.

If the problem persists, open a support case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-KSTR-0005).
