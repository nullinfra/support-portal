---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/performance_findings/large_resource/"}]
---

# Large resource

The app includes large resources.

## Impact

When publishing to the environment, large resources in the app can slow down publishing and downloading, impacting the development team.

## Why is this happening?

Large resources increase the size of the app, slowing down publishing and downloading by requiring more time and bandwidth.

## How to fix

Reduce the size of the resources to the minimum needed for their usage (below 150KB/500KB for Mobile/Web Applications). Consider serving the resources externally to the application. For example, have a screen to upload the resource and then store it in the file system or a Binary database table.
