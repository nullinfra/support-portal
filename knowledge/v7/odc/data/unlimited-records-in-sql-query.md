---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/performance_findings/unlimited_records_in_sql_query/"}]
---

# Unlimited records in SQL query

The number of records fetched from the database isn't set in the SQL query.

## Impact

More records are fetched from the database than are used by the application, resulting in useless I/O and memory consumption.

## Why is this happening?

The issue occurs because the SQL queries fetch all records by default, leading to unnecessary data retrieval and potential performance problems.

## How to fix

To limit the number of records in a SQL query using Aurora PostgreSQL, you should use the `LIMIT` clause. Note that in SQL queries, the Max. Records parameter only limits the number of records displayed and not the number of records fetched.
