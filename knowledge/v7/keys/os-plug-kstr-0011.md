---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_kstr_0011/"}]
---

# OS-PLUG-KSTR-0011

## Error message

An error just occurred.

## Platform

iOS

## Cause

An unexpected error occurred in the iOS Keychain that is not covered by any specific error type. This is a catch-all error returned when the iOS Security framework returns a status code not explicitly handled by the plugin. It may be caused by an inconsistent Keychain state, a system-level issue, or an unexpected iOS behavior.

## Impact

The requested Keystore operation cannot be performed.

## Recommended action

Try the operation again. If the error occurs consistently, restart the device to reset the Keychain state.

If the problem persists, open a support case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-KSTR-0011).
