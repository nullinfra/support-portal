---
type: Error Code
x-os-platform: [o11]
sources: [{resource: "https://success.outsystems.com/support/errors/case_management_framework_errors/os_cmfr_gen_00026/"}]
---

# OS-CMFR-GEN-00026

## Error message

`Access permissions for that Case Definition have already been granted to that <user/group>.`

## Cause

While trying to create an access control record for a case definition, the Case Management framework detected that the user/group has already been granted access to the selected case definition.

## Impact

The Case Management framework wasn't able to successfully execute the action.

## Recommended action

Verify if the values that are being passed as input to the Case Management framework action are correct. Use Service Studio's Debugger to check the input parameter's value at the time of execution.
