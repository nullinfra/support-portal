---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_kstr_0002/"}]
---

# OS-PLUG-KSTR-0002

## Error message

Function or operation not implemented.

## Platform

iOS

## Cause

The iOS Keychain API returned an `errSecUnimplemented` status, indicating that the requested Keychain function or operation is not available on the current iOS version or device configuration.

## Impact

The requested Keystore operation cannot be performed.

## Recommended action

Verify that the iOS version running on the device meets the minimum requirements for the Keystore plugin. Ensure the plugin version in use is compatible with the target iOS version.

If the problem persists, open a support case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-KSTR-0002).
