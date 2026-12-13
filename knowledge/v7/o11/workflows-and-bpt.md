---
type: Navigation
---

# Business processes (BPT) and Workflow Builder
See also: [Architecture, quality and ways of working](architecture-and-quality.md)

## Errors and warnings
- [Case Management framework errors](workflows-and-bpt/intro--support-cmfr.md)
- [Missing Entity Filter Warning](workflows-and-bpt/missing-entity-filter-warning.md)
- [Missing Process Detail Warning](workflows-and-bpt/missing-process-detail-warning.md)
- [Workflow Builder errors](workflows-and-bpt/intro--support-wbl.md)

## BPT
- fx [Daylight Savings time change can cause some BPT activities to not be processed](workflows-and-bpt/dst-change-bpt-not-processed.md): Detect DST BPT issue; DST BPT bug overview; Fix stuck BPT activities
- fx [Limit the use of conditional starts](workflows-and-bpt/limit-conditional-starts.md): Limit conditional starts
- hw [Avoid maximum ID limits in BPT tables](workflows-and-bpt/reseed-bpt-tables.md): Avoid BPT ID limit; Reseed BPT tables in SQL Server; Restart BPT sequences in Oracle
- hw [Close Human Activity Action](workflows-and-bpt/close-human-activity-action.md): Close human activity
- hw [Design Processes with Small Flows](workflows-and-bpt/small-flows.md): Split process flow
- hw [Design Scalable Database Queueing Using Light Processes](workflows-and-bpt/light-process.md): Enable light process execution; Light process overview
- hw [Designing Parallel Activities](workflows-and-bpt/parallel-activities.md): Design process patterns
- hw [How to archive old Processes - BPT](workflows-and-bpt/faq--howtos-archive-bpt.md): Archive BPT processes
- hw [Scale queries over process entities](workflows-and-bpt/scale-queries.md): Scale process queries
- hw [Separate Process Logic from Application Logic](workflows-and-bpt/separate-process-application-logic.md): Separate process logic
- hw [Terminate Idle Processes](workflows-and-bpt/terminate-idle-processes.md)
- hw [Use Process Extended Actions](workflows-and-bpt/intro--product-actions-extended.md): Process extended actions
- hw [Using Process Activities Callback Actions](workflows-and-bpt/actions-activities-callback.md): Activity callbacks; Conditional callbacks; Process callbacks
- hw [Using Process Callback Actions](workflows-and-bpt/actions-callback.md): Process callbacks
- hw [Using Processes - BPT](workflows-and-bpt/intro--product-processes.md): Design process flow; Entity action process events; Taskbox overview
- hw [Using Taskbox in Reactive Web Apps](workflows-and-bpt/intro--howtos-reactive-taskbox.md): Design process flow; Reactive taskbox setup; Taskbox overview
- ab [About Output Parameters in a Process Flow](workflows-and-bpt/process-flow-output-parameters.md): Output parameter access; Output parameter defaults
- ab [Best Practices for Designing Processes](workflows-and-bpt/intro--product-best-practices.md): Process best practices
- ab [BPT API](workflows-and-bpt/bpt-api.final.md): Use BPT actions
- ab [Conditional Start](workflows-and-bpt/class-conditional-start.md): Conditional process start
- ab [Create a Process Flow](workflows-and-bpt/intro--product-process-flow.md): Design process flow
- ab [Decision](workflows-and-bpt/class-decision.md): BPT overview; Decision activity outcomes; Decision outcome
- ab [Decision Outcome](workflows-and-bpt/class-decision-outcome.md)
- ab [Designing Conditional Paths](workflows-and-bpt/conditional-paths.md): Decision activity outcomes
- ab [End](workflows-and-bpt/class-end.md): End process activity; Terminate process property
- ab [EPA Taskbox API](workflows-and-bpt/epa-taskbox-api.final.md): Taskbox activity APIs
- ab [Execute Process](workflows-and-bpt/class-execute-process.md): Execute sub-process
- ab [Human Activity](workflows-and-bpt/class-human_activity.md): Configure human activity
- ab [Impact of Adding Activities to Process Flows](workflows-and-bpt/impact-add-activities.md): Add activity impact
- ab [Impact of Changing Parameters](workflows-and-bpt/impact-change-parameters.md): Process parameter impact
- ab [Impact of Deleting Activities from Process Flows](workflows-and-bpt/impact-delete-activities.md): Delete activity impact
- ab [Impact of Moving Activities in Process Flows](workflows-and-bpt/impact-move-activities.md): Process upgrade impact
- ab [Launch Process Action](workflows-and-bpt/launch-process-action.md): Process extended actions
- ab [Patterns for Designing Processes](workflows-and-bpt/intro--product-design-patterns.md): Process best practices
- ab [Process](workflows-and-bpt/class-process.md): Configure process properties
- ab [Process elements](workflows-and-bpt/process-elements.md): Process elements organize workflow tasks and Taskbox interactions for business processes.
- ab [Process End](workflows-and-bpt/class-process-end.md): End process activity; Terminate process property
- ab [Process Entities Attributes](workflows-and-bpt/process-entities-attributes.md): Process entity attributes
- ab [Process Flow Editor](workflows-and-bpt/process-flow-editor.md): Explore the Process Flow Editor in OutSystems 11 (O11), a tool for…
- ab [Process Flow Toolbox](workflows-and-bpt/process-flow-toolbox.md): Process tools overview
- ab [Process Start](workflows-and-bpt/class-process-start.md): Conditional process start; Design process flow
- ab [Process Tools](workflows-and-bpt/process-tools.md): Process tools overview
- ab [Processes API](workflows-and-bpt/processes-api.md): Process API entities
- ab [Start Conditional Start Action](workflows-and-bpt/start-conditional-start-action.md): Start conditional start
- ab [Upgrade processes](workflows-and-bpt/intro--product-process-upgrade.md): Process upgrade overview
- ab [Use Callback Actions](workflows-and-bpt/intro--product-actions-callback.md): Activity callbacks; Process callbacks
- ab [Use Process Entities](workflows-and-bpt/intro--product-process-entities.md): Define process entities; Query process runtime state

## Case Management Framework
- hw [Case status](workflows-and-bpt/case-state.md): Define case status; Update case status
- hw [Create a case management app](workflows-and-bpt/bootstrap-app.md): Bootstrap CMF app; Bootstrap case config; Define case status
- hw [Creating a case management app with App Starter](workflows-and-bpt/creating-cmfapp.md): Bootstrap CMF app; Define case status
- hw [Creating a case management app with subcases](workflows-and-bpt/subcase.md): Learn how to create and manage subcases in a case management app…
- hw [Defining allowed case status transitions with a case state machine](workflows-and-bpt/case-state-machine.md): Define case state machine
- hw [Defining working schedules with calendars](workflows-and-bpt/calendar.md): Case Management framework calendars let you define working hours, holidays, and non-working…
- hw [Enable multilingual Case Management framework](workflows-and-bpt/enabling-multilingualcmf.md): Adapt CMF bootstrap; Enable CMF locale; Translate CMF entities
- hw [Ensuring resolution times with SLAs](workflows-and-bpt/sla.md): Act on overdue case SLA; Configure case SLA; Set default case SLA
- hw [Groups for case management apps](workflows-and-bpt/extended-group.md): Bootstrap CMF groups; Understand GroupExtended
- hw [How to enable milestones](workflows-and-bpt/how-enable-ms.md): Add CMF milestones; Enable CMF milestones
- hw [How to get list of activities assigned to a case worker](workflows-and-bpt/list-activities.md): Enrich activity list; List case activities
- hw [How to get list of cases for a requester](workflows-and-bpt/list-cases-requester.md): Enrich requester case list; List requester cases
- hw [How to use milestones](workflows-and-bpt/how-use-ms.md): Milestone instances in OutSystems 11 (O11) Case Management framework: fetch, set as…
- hw [Introduction to multilingual Case Management framework](workflows-and-bpt/intro-multilingualcmf.md): Adapt CMF bootstrap; Translate CMF entities
- hw [Rules engine](workflows-and-bpt/rules-engine.md): Evaluate CMF rule; Set up CMF rule; Understand rules engine
- ab [Activities](workflows-and-bpt/activity.md): Provides APIs for managing human activities in case management, including assignments and…
- ab [Case Management framework reference](workflows-and-bpt/intro--product-ref.md): CMf overview
- ab [Case Services API](workflows-and-bpt/caseservices_api.final.md)
- ab [Defining intermediate goals with milestones](workflows-and-bpt/intro-ms.md): Milestones define intermediate goals in dynamic case management, marking phases and triggering…
- ab [Delegate activities](workflows-and-bpt/delegate.md): Manage CMF delegation; Use CMF delegation
- ab [Subcases introduction](workflows-and-bpt/subcase-intro.md): Track subcase completion; Understand subcases
- ab [Use Case Management framework](workflows-and-bpt/intro--product-case-management-framework.md): CMf app examples; CMf overview

## Workflow Builder
- fx [Troubleshooting Workflow Builder](workflows-and-bpt/troubleshoot.md): Update CM dependency; WFB prerequisites; WFB publish errors
- fx [Workflow Builder error reference](workflows-and-bpt/error-ref.md): WFB prerequisites; WFB publish errors
- fx [Workflow Builder FAQs](workflows-and-bpt/faq--product-workflow-builder.md): WFB data privacy; WFB governance setup; WFB prerequisites
- hw [Converting a Workflow Builder app to Service Studio](workflows-and-bpt/how-convert-service-studio.md): Workflow Builder app to Service Studio conversion in OutSystems 11 (O11): steps…
- hw [Creating a Workflow Builder app](workflows-and-bpt/how-workflow-design.md): WFB app templates
- hw [Creating a Workflow Builder app from scratch](workflows-and-bpt/how-create-app-from-scratch.md): Workflow Builder app from scratch in OutSystems 11 (O11): set up a…
- hw [How to set up the end users hierarchy](workflows-and-bpt/how-setup-end-users-hierarchy.md): Explore how to configure end user hierarchies in Workflow Builder with OutSystems…
- hw [How to set up the users governance model](workflows-and-bpt/how-setup-governance.md): WFB governance setup
- hw [How to set up Workflow Builder](workflows-and-bpt/how-setup.md): WFB env registration; WFB first login; WFB prerequisites
- hw [Publishing and testing your app](workflows-and-bpt/publish-test.md): WFB app management; WFB post-publish testing
- hw [Using the Approval Request template](workflows-and-bpt/how-approval-request-template.md): Approval Request template in OutSystems 11 (O11) Workflow Builder guides you through…
- hw [Using the Issue Report template](workflows-and-bpt/how-issue-report-template.md): Workflow Builder Issue Report template in OutSystems 11 (O11): set up app…
- hw [Using the Project Request template](workflows-and-bpt/how-project-request-template.md): WFB app templates; WFB form and workflow creation
- hw [Using Workflow Builder](workflows-and-bpt/how-use.md): WFB app statuses; WFB first login
- ab [App lifecycle management](workflows-and-bpt/app-lifecycle.md): WFB group naming; WFB production handoff
- ab [Create workflow apps with Workflow Builder](workflows-and-bpt/intro--product-workflow-builder.md): WFB app templates; WFB overview
- ab [How Workflow Builder works](workflows-and-bpt/how-works.md): WFB app architecture; WFB overview

## Workflow editor
- hw [Close Wait Action](workflows-and-bpt/close-wait-action.md): Close wait activity
- ab [Notation Reference for BPMN Practitioners](workflows-and-bpt/notation-bpmn.md): BPMN notation mapping
- ab [Wait](workflows-and-bpt/class-wait.md): Add wait activity

## EPA taskbox administration
- hw [How to configure EPA taskbox preferences](workflows-and-bpt/faq--howtos-configure-epa-taskbox.md): EPA taskbox administration

## Generate BPT troubleshooting report
- fx [BPT troubleshooting report](workflows-and-bpt/bpt-report.md): Generate BPT troubleshooting report

## More pages
- hw [Processes](workflows-and-bpt/intro--howtos-processes.md): Processes how-tos covering process creation, timers, and business process technology (BPT) patterns.
- ab [Permissions and Case Management framework actions](workflows-and-bpt/permission-actions-ac.md): Explore access control in OutSystems 11 (O11) Case Management framework, detailing permissions…
