---
type: Error Code
x-os-platform: [o11]
sources: [{resource: "https://success.outsystems.com/support/errors/workflow_builder_errors/os_wfbl_conf_00003/"}]
---

# OS-WFBL-CONF-00003

## Error message

`Cannot change the type of an existing attribute: <Name> (<Id>).`

## Cause

This error occurs when you try to change the data type of a field (attribute) that is already published.
The &lt;Name&gt; and &lt;Id&gt; includes information about the cause of the error.

## Impact

Workflow Builder can't save the application field because you can't change the data type.

## Recommended action

To change the data type of a field, create a new field with the desired data type.
