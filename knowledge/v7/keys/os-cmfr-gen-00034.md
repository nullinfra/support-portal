---
type: Error Code
x-os-platform: [o11]
sources: [{resource: "https://success.outsystems.com/support/errors/case_management_framework_errors/os_cmfr_gen_00034/"}]
---

# OS-CMFR-GEN-00034

## Error message

`Activity with Id "<activity-identifier-value>" does not belong to Case with Id "<case-identifier-value>".`

## Cause

While trying to execute the **Case_DiscardActivity** action, the Case Management framework detected that the **Activity** Identifier passed as input doesn't belong to a process associated with the case which has the Identifier &lt;case-identifier-value&gt;.

## Impact

The Case Management framework wasn't able to successfully execute the action.

## Recommended action

Verify if the values that are being passed as input to the Case Management framework action are correct. Use Service Studio's Debugger to check the input parameter's value at the time of execution.
