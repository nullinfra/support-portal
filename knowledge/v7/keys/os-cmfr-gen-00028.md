---
type: Error Code
x-os-platform: [o11]
sources: [{resource: "https://success.outsystems.com/support/errors/case_management_framework_errors/os_cmfr_gen_00028/"}]
---

# OS-CMFR-GEN-00028

## Error message

`There was an error processing this rule expression. <data-type> can't be compared with <data-type>.`

## Cause

While trying to execute a rule, the Case Management framework detected that the rule expression was trying to compare two data types that can't be compared.

## Impact

The Case Management framework wasn't able to successfully execute the action.

## Recommended action

Rewrite the rule and make sure the rule's left and right attribute data types are comparable.
