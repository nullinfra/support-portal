---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/create_case_management_and_workflow_apps/use_case_management_framework/delegate_activities/"}]
---

# Delegate activities

You can enable the delegation of cases and activities from the assigned user to another user. You can limit a delegation to a specific time or delegate indefinitely.

After a case or activity is delegated, the delegate user can perform tasks on the case or activity.

## Create, update or delete a delegation

Enable users to create, update, or delete a delegation using the [Delegation_Create](../integrations/caseconfigurations_api.final.md#Delegation_Create), [Delegation_CreateOrUpdate](../integrations/caseconfigurations_api.final.md#Delegation_CreateOrUpdate), [Delegation_Update](../integrations/caseconfigurations_api.final.md#Delegation_Update), [Delegation_Delete](../integrations/caseconfigurations_api.final.md#Delegation_Delete) actions located in the **CaseConfigurations_API** module.

The **FromGroupId** and **FromGroupExtendeId** attributes aren't implemented in the current version of Case Management framework.

To delegate the work for a set amount of time, use the **From** and **To** attributes.

## Validate a delegation

Validate a delegation using the [Delegation_IsValid](caseservices_api.final.md#Delegation_IsValid) action from the **CaseServices_API** module.

## Fetch current delegations

The following actions from the **CaseServices_API** module allow you to check delegations:

* [Delegation_GetAll](caseservices_api.final.md#Delegation_GetAll)

* [Delegation_GetById](caseservices_api.final.md#Delegation_GetById)

* [Delegation_GetByUser](caseservices_api.final.md#Delegation_GetByUser)

## Case and Activity actions that check delegations

The following actions from the CaseServices_API module check active delegations:

* [Case_OpenActivity](caseservices_api.final.md#Case_OpenActivity)

* [Case_CloseActivity](caseservices_api.final.md#Case_CloseActivity)

* [Case_CloseActivityAsync](caseservices_api.final.md#Case_CloseActivityAsync)

* [Case_BlockActivity](caseservices_api.final.md#Case_BlockActivity)

* [Case_UnblockActivity](caseservices_api.final.md#Case_UnblockActivity)

* [Case_PickupActivity](caseservices_api.final.md#Case_PickupActivity)

* [Case_TakeoverActivity](caseservices_api.final.md#Case_TakeoverActivity)

* [Case_UpdatePriority](caseservices_api.final.md#Case_UpdatePriority)

* [Case_UpdateStatus](caseservices_api.final.md#Case_UpdateStatus)

* [Case_UpdateStatusByActivityId](caseservices_api.final.md#Case_UpdateStatusByActivityId)

* [Case_AddComments](caseservices_api.final.md#Case_AddComments)

* [Activity_AddComments](caseservices_api.final.md#Activity_AddComments)

When using these actions keep the following in mind:

* Set the **DelegatedBy** attribute as the **UserId** of the user originally assinged to the case or activity.

* If you use the action for a case used under delegation, the information regarding the user that performed the action and by who delegated it, is logged in the case’s history.
