---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/performance_findings/non_optimized_local_data_fetch/"}]
---

# Non-optimized local data fetch

Applies to **Mobile** apps only.

## Impact

Avoid local data fetch on client events (On Initialize, On Ready, On Render). These events are fully serialized, so they do not take advantage of the parallel fetch of data while the screen is already rendered.

## Why is this happening?

This occurs when local data fetch is performed in client events.

## How to fix

Data retrieval should occur inside data fetch calls to enable the parallelization of several data fetches and screen rendering. If a data fetch depends on a previous fetch, use the On After Fetch event.
