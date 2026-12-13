---
type: Error Code
x-os-platform: [o11]
sources: [{resource: "https://success.outsystems.com/support/errors/case_management_framework_errors/os_cmfr_gen_00008/"}]
---

# OS-CMFR-GEN-00008

## Error message

`There's no access control for that <user/group>/<case/case definition> pairing.`

## Cause

When trying to update or revoke the user or group access to a case or case definition, the Case Management framework detected there was no access control record matching the provided pairing.

## Impact

The Case Management framework wasn't able to successfully execute the action.

## Recommended action

Verify if the values that are being passed as input to the Case Management framework action are correct. Use Service Studio's Debugger to check the input parameter's value at the time of execution.
