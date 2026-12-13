---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/using_processes_bpt/use_process_extended_actions/start_conditional_start_action/"}]
---

# Start Conditional Start Action

Use the **Start&lt;Conditional Start Name&gt;** [process activity extended action](intro--product-actions-extended.md) in an action flow to start a **Conditional Start**. Once started, an instance of the Conditional Start flow is created and executed while the Conditional Start continues to listen for more incoming events.

## Input parameters

* **ProcessId**: id of the process instance where the Conditional Start instance is executed. (Type: Process Identifier; Mandatory)

Use [Process Entities](intro--product-process-entities.md) to obtain the process identifier.

* **Conditional Start Input Parameters**: one parameter for each input parameter in the Conditional Start definition.

The input parameters must be in the same order and of the same type as what is defined in the Conditional Start.
