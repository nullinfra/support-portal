---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_file_0005/"}]
---

# OS-PLUG-FILE-0005

## Error message

The `METHOD_NAME` input parameters aren't valid.

## Platform

iOS and Android

## Cause

One or more of the parameters passed to the specified method are invalid, missing, or of an unexpected type. Each plugin method expects specific parameters (for example, `Path` and `Directory`), and this error is thrown when those expectations are not met.

## Impact

The requested filesystem operation won't be executed.

## Recommended action

Review the documentation for the method referenced in the error message and verify that all required parameters are provided with valid values. In particular:

* Ensure that text parameters such as `Path` are not empty when required.
* Ensure that the `Directory` parameter uses one of the accepted values from its static entity, rather than providing a string directly.
* Check that no required parameter is missing or has an empty value.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FILE-0005).
