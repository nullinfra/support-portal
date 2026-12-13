---
type: Error Code
x-os-platform: [o11]
sources: [{resource: "https://success.outsystems.com/support/errors/case_management_framework_errors/os_cmfr_gen_00017/"}]
---

# OS-CMFR-GEN-00017

## Error message

`There's already an active Case Status defined as initial.`

## Cause

While trying to create or update a case status with the attribute **IsInitial** set as **True**, the Case Management framework detected that an existing status is already set as initial. There can only be one case status set as initial for each case definition.

## Impact

The Case Management framework wasn't able to successfully execute the action.

## Recommended action

Before executing the action again:

* Update the existing case status and set its **IsInitial** attribute to **False**.
* Delete the existing case status using the **CaseStatus_Delete** action of the **CaseConfigurations_API** module.
