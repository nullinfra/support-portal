---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/about_business_processes/implement_workflow/human_activity_status_definitions/"}]
---

# Human activity status definitions

At any given time, based on the progress of the human activity, the **HumanActivityNode** can be in one of the following statuses:

**Running** - The human activity is currently being executed, such as when a service action is retrieving data.

**Waiting** - The human activity waits for its **Close on** event, for example when an end user completes the task in your app, or for its **Close after timeout**, whichever happens first. When either one happens, the human activity closes and the workflow moves to the next step.

**Completed** - The human activity has finished, allowing the workflow to proceed to the next step.

**Terminated** - The human activity stops before it finishes because the workflow instance ends early, which happens when:

* The instance reaches a **Terminate** node.
* Someone terminates the instance in the Portal.
* An app calls the [ProcessTerminate](../studios-and-getting-started/workflows.md#processterminate) action.
* The instance reaches the limit of 1,000 activities.

**Error** - The human activity encounters an issue, which can happen due to:

* A failure in the service action it depends on.
* Reaching the maximum number of retries without successful execution.
* Temporary problems, such as a service being unavailable.

**Open** - The human activity has been opened by an end-user but has not yet proceeded to execution.

## Modify human activity at runtime

At runtime from the ODC Studio, you can use the low-code APIs to do the following:

* [Manually assign or re-assign human activity to a different user](../studios-and-getting-started/workflows.md#humanactivityassign)

* [Open a human activity](../studios-and-getting-started/workflows.md#humanactivityopen)

* [Release a human activity from a user](../studios-and-getting-started/workflows.md#humanactivityrelease)

Here's the human activity status transition diagram that depicts the state transitions as you execute the different low-code APIs or terminate the workflow or close the human activity.

This diagram indicates the following:

* You can execute **HumanActivityOpen** API when the human activity node is in either **Running** or **Waiting** state. On execution of the API, the status of human activity node changes to **Open**.

* You can execute **HumanActivityAssign** API when the human activity node is in either **Open**, **Running**, or **Waiting** state. On execution of the API, the status of human activity node remains unchanged.

* You can execute **HumanActivityRelease** API when the human activity node is in either **Open**, **Running**, or **Waiting** state. On execution of the API, the status of human activity node status changes to **Waiting**.

* You can terminate the workflow at any time using **ProcessTerminate** API or from the portal. On execution of the API, any ongoing activities (except automatic activities) are interrupted and their status changes to **Terminated**. For detailed information, refer to [Terminate a workflow](terminate-workflow.md).

* You can trigger the close on event at any time and the status of the human activity node changes to **Completed**.

## Related resources

* [Human activity in a workflow](add-human-activity.md)

* [Add human activity](add-human-activity-procedure.md)
