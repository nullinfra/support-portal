---
type: Error Code
x-os-platform: [o11]
sources: [{resource: "https://success.outsystems.com/support/errors/workflow_builder_errors/os_wfbl_gen_00001/"}]
---

# OS-WFBL-GEN-00001

## Error message

`Cannot remove case application version since it's not in Draft : <ApplicationVersionId>.`

## Cause

This error occurs when you try to delete an application on Workflow Builder but it fails due to an application version status validation.
The &lt;ApplicationVersionId&gt; includes the version id of the application you're trying to delete.

## Impact

You ccan't delete the selected application from Workflow Builder when the delete option is available.

## Recommended action

Logout and login again from Workflow Builder. If the problem persists, create a case with [OutSystems support](https://success.outsystems.com/Support).
