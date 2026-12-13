---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_fltr_0001/"}]
---

# OS-PLUG-FLTR-0001

## Error message

The error message differs depending on the platform version.

### Error message on O11

Cordova isn't defined.

### Error message on ODC

Cordova / Capacitor isn't defined.

## Platform

iOS, Android, and PWA

## Cause

The runtime bridge required by the File Transfer client action isn't available when the action is called. On O11 this bridge is Cordova; on ODC it can be either Capacitor or Cordova.

This typically happens when the action runs before the mobile shell has finished loading the required bridges, or when the app runs in a context where the bridge isn't present (for example, a browser preview).

## Impact

File transfer operations can't be performed. The `IsAvailable` output of `CheckFileTransferPlugin` is `False`.

## Recommended action

Verify the plugin is correctly installed and the app is running in a supported environment. If the app targets native mobile, ensure a mobile package has been generated that includes the plugin.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLTR-0001).
