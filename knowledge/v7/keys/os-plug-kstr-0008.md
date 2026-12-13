---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_kstr_0008/"}]
---

# OS-PLUG-KSTR-0008

## Error message

User interaction is currently not allowed.

## Platform

iOS

## Cause

The iOS Keychain API returned an `errSecInteractionNotAllowed` status. The Keychain item being accessed requires user authentication (for example, a biometric prompt or a passcode entry), but the app is currently running in a context where user interaction is not permitted, such as in the background or during device startup before the first unlock.

## Impact

The requested Keystore operation cannot be completed because the required authentication prompt cannot be displayed.

## Recommended action

Ensure the Keystore operation is triggered only when the app is in the foreground and the device is fully unlocked. Avoid calling the plugin in background tasks, push notification handlers, or other non-interactive execution contexts.

If the problem persists, open a support case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-KSTR-0008).
