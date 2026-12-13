---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_fltr_0004/"}]
---

# OS-PLUG-FLTR-0004

## Error message

The method's input parameters aren't valid.

## Platform

iOS and Android

## Cause

The file path provided to the file transfer operation is empty. The native library validates all input parameters before executing the transfer and throws this error when a required path value is missing or blank.

## Impact

The file transfer operation doesn't execute.

## Recommended action

Check that the file path parameter passed to the plugin method is a non-empty Text value. Ensure all required parameters are properly set before calling the file transfer method.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLTR-0004).
