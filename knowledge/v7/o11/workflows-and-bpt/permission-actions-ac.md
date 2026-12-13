---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/create_case_management_and_workflow_apps/use_case_management_framework/managing_access_to_cases/permissions_and_case_management_framework_actions/"}]
---

# Permissions and Case Management framework actions

Access control in the Case Management framework works by preventing access to a case unless a user has been granted permission to do so.

## Permissions

The following access rights, or permissions, exist in the Case Management framework:

Read-only
: Allows access to read case information.

Write
: Allows access to read and to modify case information.

## Access control in API actions

If a user attempts to access a case they don't have permission to read or write to, an exception is raised indicating that access to that resource is restricted and that the user doesn't have the permission to access the resource.

For **Service actions**, some return a single case and others a list of cases. If the user does not have read permissions for all cases in a list of cases, only the ones they do have access to are returned. The cases they don't have access to are ignored and no exception is raised.

| Action Type | Action | Required Permission | Return Type |
| --- | --- | --- | --- |
| Case | [Case_AddComments](caseservices_api.final.md#Case_AddComments) | Write | Single |
| Case | [Case_AddTags](caseservices_api.final.md#Case_AddTags) | Write | Single |
| Case | [Case_RemoveTag](caseservices_api.final.md#Case_RemoveTag) | Write | Single |
| Case | [Case_Complete](caseservices_api.final.md#Case_Complete) | Write | Single |
| Case | [Case_Delete](caseservices_api.final.md#Case_Delete) | Write | Single |
| Case | [Case_UpdatePriority](caseservices_api.final.md#Case_UpdatePriority) | Write | Single |
| Case | [Case_UpdateStatus](caseservices_api.final.md#Case_UpdateStatus) | Write | Single |
| Activity | [Case_BlockActivity](caseservices_api.final.md#Case_BlockActivity) | Write | Single |
| Activity | [Case_UnblockActivity](caseservices_api.final.md#Case_UnblockActivity) | Write | Single |
| Activity | [Case_CloseActivity](caseservices_api.final.md#Case_CloseActivity) | Write | Single |
| Activity | [Case_CloseActivityAsync](caseservices_api.final.md#Case_CloseActivityAsync) | Write | Single |
| Activity | [Case_OpenActivity](caseservices_api.final.md#Case_OpenActivity) | Write | Single |
| Activity | [Case_PickupActivity](caseservices_api.final.md#Case_PickupActivity) | Write | Single |
| Activity | [Case_ReleaseActivity](caseservices_api.final.md#Case_ReleaseActivity) | Write | Single |
| Activity | [Case_SkipActivity](caseservices_api.final.md#Case_SkipActivity) | Write | Single |
| Activity | [Case_TakeoverActivity](caseservices_api.final.md#Case_TakeoverActivity) | Write | Single |
| Activity | [Case_PerformActionActivity](caseservices_api.final.md#Case_PerformActionActivity) | Write | Single |
| Service | [Case_GetActivitiesTimeline](caseservices_api.final.md#Case_GetActivitiesTimeline) | Read-only | Single |
| Service | [Case_GetAllHistoryByIdAndDate](caseservices_api.final.md#Case_GetAllHistoryByIdAndDate) | Read-only | Single |
| Service | [Case_GetAllTags](caseservices_api.final.md#Case_GetAllTags) | Read-only | Single |
| Service | [Case_GetDetailsByCaseId](caseservices_api.final.md#Case_GetDetailsByCaseId) | Read-only | Single |
| Service | [Case_GetHistory](caseservices_api.final.md#Case_GetHistory) | Read-only | Single |
| Service | [Case_GetAllSubcases](caseservices_api.final.md#Case_GetAllSubcases) | Read-only | Single |
| Service | [Case_GetActivities](caseservices_api.final.md#Case_GetActivities) | Read-only | List |
| Service | [Case_GetActivitiesByCaseId](caseservices_api.final.md#Case_GetActivitiesByCaseId) | Read-only | List |
| Service | [Case_GetAllByUserWithAccess](caseservices_api.final.md#Case_GetAllByUserWithAccess) | Read-only | List |
| Service | [Case_GetByTagId](caseservices_api.final.md#Case_GetByTagId) | Read-only | List |
| Service | [Case_GetByTagLabel](caseservices_api.final.md#Case_GetByTagLabel) | Read-only | List |
| Service | [Case_GetAllByExternalRequester](caseservices_api.final.md#Case_GetAllByExternalRequester) | Read-only | List |
| Service | [Case_GetAllByGroupWithAccess](caseservices_api.final.md#Case_GetAllByGroupWithAccess) | Read-only | List |
| Service | [Case_GetAllByUserId](caseservices_api.final.md#Case_GetAllByUserId) | Read-only | List |
