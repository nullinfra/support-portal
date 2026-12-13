---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/outsystems_language_and_elements/system_actions/applicationinvalidatecache_server_action/"}]
---

# ApplicationInvalidateCache server action

ApplicationInvalidateCache invalidates server-side caches for the calling application, across all replicas.

Aggregates, Advanced SQL queries, and server actions store their results in memory when you set their **Cache in Minutes** property. Each application replica keeps an independent copy of that cached data. For details on that property, refer to [Query data using aggregates](aggregate.md#properties), [Query data using SQL](use-sql.md), and [Server Action](../logic/server-action.md#properties).

ApplicationInvalidateCache takes no inputs and returns no outputs.
