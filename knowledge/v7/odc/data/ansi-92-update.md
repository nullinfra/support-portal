---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/data_management/fetch_data_from_the_database_in_outsystems/query_data_using_sql/understand_ansi_92_syntax_in_sql_nodes/update_statement_in_ansi_92_queries/"}]
---

# UPDATE statement in ANSI-92 queries

```sql
UPDATE entity
SET assignment [, assignment ]*
[ WHERE condition ]

assignment:
        attribute = expression
```

`UPDATE` updates records in an entity on an external system.

One or more attributes must be assigned a new value in the `SET` clause. Attributes may be assigned in any order but a given attribute may only be assigned once. The attributes may be qualified (`{entity}.[attribute]`) and this is recommended to avoid potential issues when attributes are renamed in ODC Portal.

If the `WHERE` clause isn't specified, the operation will update all records in the entity.

If the `WHERE` clause is specified, the operation will only update records for which the `condition` evaluates to true.

`UPDATE` never returns a result.

* The user configured on the connection must have permission to update records in the entity on the external system.

## Examples

```sql
-- Update all records in an entity to have uppercase [first] and [last] attributes
UPDATE {entity}
SET {entity}.[first] = UPPER({entity}.[first]), {entity}.[last] = UPPER({entity}.[last])

-- Update only matching records in an entity to increment each [counter] by 1
UPDATE {entity}
SET {entity}.[counter] = {entity}.[counter] + 1
WHERE {entity}.[id] = 1 OR {entity}.[id] = @dynamic;
```

## Compatibility

| Data Source | Update |
| -------------------- | --------------- |
| Microsoft SQL Server | Yes |
| MySQL | Yes |
| Oracle | Yes |
| PostgreSQL | Yes |
| Salesforce | Yes |
| SAP OData | Yes1 |

1: The entity must have a `PATCH` or `PUT` API. `UPDATE` doesn't support writing to SAP OData Navigation Properties (`Record` attributes).

### Known issues

* Subqueries aren't supported in the `WHERE` clause
