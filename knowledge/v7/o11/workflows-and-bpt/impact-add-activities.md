---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/using_processes_bpt/upgrade_processes/impact_of_adding_activities_to_process_flows/"}]
---

# Impact of Adding Activities to Process Flows

When you publish a module containing modified [process flows](process-flow-editor.md), all of the executing process instances that were based on the former process flows are automatically upgraded by OutSystems. This topic lists some examples of the impact of newly added activities on executing process instances.

## Process Instance is Executing After the Added Activity

In this case the execution of the process instance has already passed the added activity and **continues executing**.

## Process Instance is Executing Before the Added Activity

In this case the execution of the process instance has not passed the added activity and **continues executing**.

## Process Instance is Executing in a New Branch

In this case the execution of the process instance has already passed the new branch and **continues executing**.
