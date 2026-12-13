---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/performance_findings/server_data_not_storing_asynchronously/"}]
---

# Server data not storing asynchronously

Applies to **Mobile** apps only.

Server data isn't stored in the local database asynchronously.

## Impact

Synchronously storing server data blocks screens and/or actions that may impact the overall user experience.

## Why is this happening?

This issue arises because the server data in the mobile application is stored in the local database synchronously, rather than asynchronously

## How to fix

Use TriggerOfflineDataSync to execute OfflineDataSync asynchronously and react to the OnSyncComplete event to update UI modules.

For more information, see the [Data Synchronization](https://learn.outsystems.com/training/journeys/data-synchronization-668) online course.
