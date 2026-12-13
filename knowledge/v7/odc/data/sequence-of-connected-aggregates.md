---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/performance_findings/sequence_of_connected_aggregates/"}]
---

# Sequence of connected Aggregates

Sequence of Aggregates that reference one another.

## Impact

A sequence of Aggregates referencing one another usually leads to unnecessary data fetching. Considering that each Aggregate executes a request to the database, this results in unnecessary database communication overhead.

## Why is this happening?

Aggregates reference one another leading to multiple database queries, causing unnecessary data-fetching and latency.

## How to fix

Merge the sequence of Aggregates into a single Aggregate using a join to retrieve all the needed data.
