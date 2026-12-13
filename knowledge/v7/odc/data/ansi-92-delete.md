---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/data_management/fetch_data_from_the_database_in_outsystems/query_data_using_sql/understand_ansi_92_syntax_in_sql_nodes/delete_statement_in_ansi_92_queries/"}]
---

# DELETE statement in ANSI-92 queries

```sql
DELETE FROM entity
[ WHERE condition ]
```

`DELETE` deletes records in an entity on an external system.
If the `WHERE` clause isn't specified, the operation will delete all records in the entity.
If the `WHERE` clause is specified, the operation will only delete records for which the boolean expression evaluates to true.
`DELETE` never returns a result.

* The user configured on the connection must have permission to delete records in the entity on the external system.

## Examples

```sql
-- Delete all records in an entity
DELETE FROM {entity};

-- Delete only matching records in an entity
DELETE FROM {entity} WHERE {entity}.[id] = 1 OR {entity}.[id] = @dynamic;
```

## Compatibility

| Data Source | Delete |
| -------------------- | ----------------------------------------- |
| Microsoft SQL Server | Yes |
| MySQL | Yes |
| Oracle | Yes |
| PostgreSQL | Yes |
| Salesforce | Yes |
| SAP OData | Yes. The entity must have a `DELETE` API. |

### Known issues

* Subqueries and joins aren't supported in the `FROM` or `WHERE` clauses
