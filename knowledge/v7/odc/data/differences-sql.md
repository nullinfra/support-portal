---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_for_o11_developers/sql_queries_compared_to_outsystems_11/"}]
---

# SQL queries compared to OutSystems 11

In OutSystems 11, you can choose to use SQL Server, Azure SQL Database or Oracle as the database for your apps. In OutSystems Developer Cloud (ODC), your apps use Aurora PostgreSQL.

In ODC you build SQL queries for your apps using the SQL logic element as in OutSystems 11. But because of the different underlying database technology when you build SQL queries there are some important syntax differences. The following table shows the main ones.

| Topic | OutSystems 11 example (SQL Server or Azure SQL Database) | ODC equivalent (Aurora PostgreSQL) |
| --- | --- | --- |
| Comparison of Time data type | `[…] WHERE {UseCase_Time}.[Time] > '11:01:41'` | `[…] WHERE {UseCase_Time}.[Time]::time > '11:01:41'` |
| Concatenate text string | `[…] WHERE {Org}.[Name] = 'First' + 'Last'` | `[…] WHERE {Org}.[Name] = 'First'` \ | \ | `'Last'` |
| INSERT | `INSERT INTO {Product} ({Product}.[Name])`
`VALUES ('abc')` | `INSERT INTO {Product}([Name])`
`VALUES ('abc')` |
| LIKE (Case and accent insensitive) | `[…] WHERE {Org}.[Name] LIKE '%asd%'` | `[…] WHERE caseaccent_normalize({Org}.[Name] collate "default") LIKE caseaccent_normalize('%asd%')`

See [this section](#case-and-accent) for further examples. |
| Limiting records | `SELECT TOP 10 *`
`FROM {Organization}` | `SELECT {Organization}.*`
`FROM {Organization} LIMIT 10` |
| Random records | `SELECT TOP 1 *`
`FROM {Org} ORDER BY NEWID()` | `SELECT {Org}.*`
`FROM {Org} ORDER BY RANDOM()`
`LIMIT 1;` |
| Selecting attributes | `SELECT *`
`FROM {Organization}` | `SELECT {Organization}.*`
`FROM {Organization}` |
| UPDATE | `UPDATE {Products}`
`SET {Products}.[Name] = 'abc'`
`WHERE {Products}.[Id]= 2` | `UPDATE {Products}`
`SET [Name] = 'abc'`
`WHERE {Products}.[Id] = 2` |

 You can read more information on PostgreSQL syntax in the [official documentation](https://www.postgresql.org/docs/).

## Case and accent insensitive queries { #case-and-accent }

You need to pay attention to how you write case and accent insensitive SQL queries. Aurora PostgreSQL is a case and accent sensitive database. To allow case and accent insensitive text operations (CIAI), PostgreSQL introduces the concept of [non-deterministic collations](https://www.postgresql.org/docs/12/collation.html).

The non-deterministic collation in ODC is, by default, defined at the singular level and for all the columns that ODC creates. This means:

* The SQL database operators (=, <>, >, >=, <, <=) are CIAI and the default comparison in ODC.
* The pattern matching operators of LIKE, SIMILAR, and REGEX aren't supported through non-deterministic collations.

### Pattern matching operators

The **pattern matching operators aren't supported and result in runtime errors**. For example, you get an error like "DataBaseException Error in advanced query SQL1 (...) with nondeterministic collations, in which these operators are not supported."

**For pattern matching operators use the function caseaccent_normalize** directly in the SQL Node (AdvancedQuery), in each pattern matching operator.

Here is an example for LIKE:

    SELECT * from table
    WHERE caseaccent_normalize(col1 collate "default")
    LIKE caseaccent_normalize(col2 collate "default");

The `collate "default"` part is only needed when the pattern is applied to a column with non-deterministic collation, which is in all the text-based columns. You can skip `collate "default"` in something that uses literals like:

    SELECT * from table
        WHERE caseaccent_normalize(col1 collate "default")
        LIKE caseaccent_normalize('%something');

Here is an example for **regexp_replace**:

    SELECT regexp_replace(caseaccent_normalize(col1 collate "default"), '.stuff to replace.', '') FROM table;
