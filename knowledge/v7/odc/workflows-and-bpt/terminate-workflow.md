---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/about_business_processes/implement_workflow/terminate_a_workflow/"}]
---

# Terminate a workflow

When implementing your workflow, you can use a **Terminate** node to stop the workflow execution.

When a **Terminate** node is reached in a workflow:

1. Any ongoing activities (except automatic activities) are interrupted and their status changes to **Terminated**.

1. Any ongoing automatic activities are executed. Once finished, their status changes to either **Completed** or **Error**.

1. The workflow instance status changes to **Done**.

You can also terminate a workflow using [ProcessTerminate API](../studios-and-getting-started/workflows.md#processterminate).

## Related resources

* [Troubleshooting workflows](troubleshooting-workflows.md)

* [Deploy workflows](../deployment-and-lifetime/deploy-apps.md)

* [End a workflow](end-workflow.md)
