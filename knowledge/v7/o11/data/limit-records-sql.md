---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/data_management/data_operations/best_practices_for_fetching_data/control_the_number_of_records_fetched_from_the_db/"}]
---

# Control the number of records fetched from the DB

In an app usually only a fixed set of rows is returned when listing information. Additional records are fetched with the use of pagination or infinite scroll mechanism. Your Aggregates or SQL queries should always take into account the required number of records.

## Impact

Not limiting the number of rows in a query results in unnecessary CPU use, IO consumptions on the database, and unwanted memory take on the Web Server - just to hold the result of the entire query. Imagine fetching 1K records in every call when all you need is the first 10 records.

## Best practices

With Aggregates:

* Set the **Max. Records** property of the aggregate to the required usage.

* If required, the **&lt;Aggregate&gt;.Count** contains the total count of records, without the **Max. Records** limitation.

With SQL queries:

To limit the number of rows, to the rows required in a SQL query, it isn't enough to set the **Max. Records**. This doesn't change the query itself to limit the number of rows (it limits the number of rows that are copied to the output record list, so there is still an unnecessary load on the database).

The solution is to control the number of rows inside the query:

For SQL databases, make sure to add the `maxrows` query parameter inside parentheses so the value can be an **integer**. If you omit the parentheses, you need to set the query parameter's data type to text and therefore enable **Expand Inline** for the query to execute. Note that enabling **Expand Inline** can make your app vulnerable to [SQL injection](../identity-users-security/sql-injection-warning.md).

By changing your queries to limit the number of retrieved rows, you no longer rely on the **&lt;Query&gt;.Count** property to get the correct count of rows complying with the original query conditions and joins. If you need the total number of rows, you must make a separate query to do that count.
