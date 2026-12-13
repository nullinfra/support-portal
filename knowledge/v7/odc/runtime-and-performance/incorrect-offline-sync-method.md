---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/performance_findings/incorrect_offline_sync_method/"}]
---

# Incorrect offline sync method

Applies to **Mobile** apps only.

Offline sync patterns are not implemented correctly.

## Impact

Offline synchronization is crucial to ensure data consistency between the device and the server. It is essential for maintaining functionality when the device is not connected to the internet, allowing users to continue using the app, and ensuring that any changes made locally are reflected on the server once connectivity is restored.

## Why is this happening?

Offline synchronization is not being made or is being executed with poor performance.

## How to fix

Place the local entity synchronization actions inside the OfflineDataSync action, configure the manual and automatic start of sync, and use TrigerOfflineDataSync for background synchronizations. Use the SyncUnit parameter to prevent updating unnecessary entities.

For more information, see the online course on [Data Synchronization](https://learn.outsystems.com/training/journeys/data-synchronization-668).
