---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/performance_findings/non_optimized_local_storage/"}]
---

# Non-optimized Local Storage

Applies to **Mobile** apps only.

The Local Storage model is not optimized.

## Impact

A non-optimized Local Storage forces the use of multiple joins in client aggregates, hindering the app's performance on mobile devices.

## Why is this happening?

Local Storage is either being copied exactly from server entities or using a complex model (including too many fields, foreign keys, or complex data types).

## How to fix

Simplify local entities to the minimum number of attributes and de-normalize them as much as possible, still keeping them simple; review client aggregates for unnecessary joins.

For more information, see the [Local Storage](https://learn.outsystems.com/training/journeys/local-storage-676) online course.
