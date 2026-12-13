---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/about_business_processes/troubleshooting_workflows/"}]
---

# Troubleshooting workflows

Troubleshooting workflow instances involves tracking and analyzing the progress, performance, and outcomes of specific instances of your workflows. It ensures that processes are running as expected and identifies potential bottlenecks, inefficiencies, or failures in real time.

After you deploy a workflow in a specific environment, an instance of that workflow can end up with one of the following statuses:

* **Active**: An instance is active when its start activity is triggered (for example, a loan approval request). It remains in an active status until all activities are completed or the instance is terminated.

* **Active with errors**: An instance is active with errors when an activity from that same instance has an error status.

* **Done**: An instance is done when it completes the last activity of the workflow.

* **Terminated**: An instance is terminated when someone terminates it in the Portal, when an app calls the [ProcessTerminate](../studios-and-getting-started/workflows.md#processterminate) action, or when the instance reaches the limit of 1,000 activities. A terminated instance can no longer continue its course. You can only terminate an instance that's in an **Active** or **Active with errors** state. When an instance reaches a **Terminate** node, its status changes to **Done**, not **Terminated**.

You can view the status of a workflow instance on the **Instances** tab of the workflow detail in the ODC Portal. To view the details of an instance, select it. The details include the executing activities and their status, the activity inputs and outputs, and an overview of the instance's execution flow. Use these details to check that the workflow works as expected and to identify issues.

## Troubleshooting instance errors

A workflow can end up with an Active with errors status for one of the following reasons:

* App-side error
    * Error in a service action
* Process-side error
    * Service action in an error state
    * Activity timeout
    * Error in an expression

To investigate the error further, follow these steps:

1. Click the **Active with errors** instance.

1. Select the erroneous workflow activity to display the error details.

1. After fixing the error, you can **Retry** the activity.

   **Note**: You can only retry automatic activities, human activities, and decisions.

Additionally, for more information about the error, you can navigate to the related Trace or [log](logs.md), when available.

Workflows are automatically retried up to 10 times if an execution of a service action or the delivery of a back-end event fails. The following backoff policy applies to the automatic retries: 5s, 10s, 20s, 30s, 1m, 2m, 4m, 8m, 16m, 32m.

## Related resources

* [Workflow logs](logs.md)
