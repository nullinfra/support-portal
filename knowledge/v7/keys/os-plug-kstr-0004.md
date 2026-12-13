---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_kstr_0004/"}]
---

# OS-PLUG-KSTR-0004

## Error message

Failed to allocate memory.

## Platform

iOS

## Cause

The iOS Keychain API returned an `errSecAllocate` status, indicating that the system was unable to allocate the memory needed to complete the Keychain operation. This is typically caused by insufficient available memory on the device.

## Impact

The requested Keystore operation cannot be performed.

## Recommended action

Free device memory by closing background applications and try again. If the issue persists after freeing memory, restart the device.

If the problem persists, open a support case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-KSTR-0004).
