---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/maintainability_findings/unused_aggregate_or_sql_query/"}]
---

# Unused Aggregate or SQL Query

An Aggregate or SQL query isn't used.

## Impact

Unused data queries (Aggregates or SQL queries) can waste resources and degrade performance, as they might run even if not referenced. Unused data queries also bloat your code base, making maintenance and debugging difficult.

## Why is this happening?

The logic defines an aggregate or SQL query, but it's not used or referenced anywhere in the app.

## How to fix

Consider deleting the aggregate or SQL query if they aren't strictly necessary.
