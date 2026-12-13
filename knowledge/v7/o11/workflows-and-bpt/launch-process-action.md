---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/using_processes_bpt/use_process_extended_actions/launch_process_action/"}]
---

# Launch Process Action

Use the **Launch&lt;Process Name&gt;** [process extended action](intro--product-actions-extended.md) in an action flow to launch the execution of a **Process**. This process is **executed asynchronously**, that is, it is launched and executed independently from the action flow execution, which immediately steps to the next element in the flow.

## Input parameters

* **Process Input Parameters**: one parameter for each input parameter in the process definition.

The input parameters must be in the same order and of the same type as what is defined in the process.

Text input parameters are limited to 2000 characters. See [performance best practices for data modeling](../data/data-model-best-practices.md#isolate-large-text-and-binary-data).

## Output parameters

* **Id**: Identifier of the created process. The `Id` argument is of type Process Identifier.

See [how to access the output parameters](intro--product-actions-extended.md).
