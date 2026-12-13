---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/using_processes_bpt/use_process_extended_actions/close_wait_action/"}]
---

# Close Wait Action

Use the **Close&lt;Wait Name&gt;** [process activity extended action](intro--product-actions-extended.md) in an action flow to close a **Wait** activity. Once closed, the Wait activity ends its execution.

Closing [Wait](class-wait.md) activities demands advanced knowledge about the Platform to either obtain the Wait activity identifier or supply the activity identifier to the Screen Actions.

## Input parameters

* **ActivityId**: id of the activity instance. (Type: Activity Identifier; Mandatory)

* **Wait Output Parameters**: one input parameter for each output parameter in the Wait activity definition, if any.

The input parameters must be in the same order and of the same type as what is defined in the Wait activity.
