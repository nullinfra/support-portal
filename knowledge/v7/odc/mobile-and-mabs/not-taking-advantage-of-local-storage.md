---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/performance_findings/not_taking_advantage_of_local_storage/"}]
---

# Not taking advantage of Local Storage

Applies to **Mobile apps** only.

Using too many server requests (screen data action) instead of Local Storage.

## Impact

If the app uses too many screen data actions to gather data from the server, it indicates that Local Storage isn't properly defined or used, as all data is retrieved from the server. This hinders performance and offline requirements in mobile applications.

## Why is this happening?

The app relies too heavily on screen data actions.

## How to fix

Implement proper synchronization mechanisms and Local Storage to ensure that most data is available in the local storage and facilitates offline scenarios.

For more information, see the [Data Synchronization](https://learn.outsystems.com/training/journeys/data-synchronization-668) online course.
