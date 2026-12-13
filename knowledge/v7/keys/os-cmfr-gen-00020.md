---
type: Error Code
x-os-platform: [o11]
sources: [{resource: "https://success.outsystems.com/support/errors/case_management_framework_errors/os_cmfr_gen_00020/"}]
---

# OS-CMFR-GEN-00020

## Error message

`Both statuses must belong to the same Case Definition.`

## Cause

While trying to create or update a case state machine, the Case Management framework detected that the **CaseStatusId** and **NextCaseStatusId** attributes match case statuses that belong to different case definitions.

## Impact

The Case Management framework wasn't able to successfully execute the action.

## Recommended action

Make sure that the case status identifiers sent in the **CaseStatusId** and **NextCaseStatusId** attributes reference statuses that belong to the same case definition.
