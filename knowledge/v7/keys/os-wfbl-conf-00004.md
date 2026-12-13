---
type: Error Code
x-os-platform: [o11]
sources: [{resource: "https://success.outsystems.com/support/errors/workflow_builder_errors/os_wfbl_conf_00004/"}]
---

# OS-WFBL-CONF-00004

## Error message

`Cannot decrease the Length of an existing attribute: <Name> (<Id>).`

## Cause

This error occurs when you try to decrease the Length of a Text field (attribute) that is already published.
The &lt;Name&gt; and &lt;Id&gt; indicates the field with the error.

## Impact

Workflow Builder can't save the application field because you can't change the length of the field.

## Recommended action

Since you can't change the Length of the field, create a new field with the desired text Length.
