---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/performance_findings/unlimited_records_in_aggregate/"}]
---

# Unlimited records in Aggregate

The number of records fetched from the database isn't set in Aggregate.

## Impact

More records are fetched from the database than are used by the application, resulting in useless I/O and memory consumption.

## Why is this happening?

The issue occurs because Aggregates fetch all records by default, leading to unnecessary data retrieval and potential performance problems.

## How to fix

Set the **Max. Records** parameter of the Aggregate to the required amount of records.

For more information, refer to [best practices for fetching and displaying data](../screens-blocks-and-events/best-practices-fetch-display-data.md#max-records).
