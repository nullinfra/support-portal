---
type: Error Code
x-os-platform: [o11]
sources: [{resource: "https://success.outsystems.com/support/errors/case_management_framework_errors/os_cmfr_gen_00001/"}]
---

# OS-CMFR-GEN-00001

## Error message

`The <input-parameter> you've entered is either incorrect or null.`

## Cause

While trying to execute an action, the Case Management framework detected an incorrect or null input parameter.

## Impact

The Case Management framework wasn't able to successfully execute the action.

## Recommended action

Verify if the value that's being passed as input to the Case Management framework's action is correct. Use Service Studio's Debugger to check the input parameter's value at the time of execution.
