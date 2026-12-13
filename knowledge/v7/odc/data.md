---
type: Navigation
---

# Data
See also: [Logic](logic.md), [Deployment and ODC Portal](deployment-and-lifetime.md), [AI and Mentor](ai-and-mentor.md)

## Known incidents
- [Entity Name automatically renamed to Name2](data/im-2772.md)
- [Error executing query due to permission denied](data/im-3519.md): 42501: permission denied for schema runtime, Error in advanced query, OS-BERT-60407
- [ERROR: operator does not exist / ERROR: operator is not unique in Advanced SQL](data/im-2864.md)
- [Translations of Static Entities not applying to an application](data/im-1893.md)
- [Unable to create a connection via Private Gateway to Azure SQL - incorrect client IP](data/im-3726.md)
- [Unable to create external database connection - IP address is not allowed to access the server](data/im-3458.md)

## SQL
- fx [Aggregate or SQL query inside a cycle](data/aggregate-or-sql-query-inside-a-cycle.md): SQL best practices
- fx [CALL external stored procedures in ANSI-92 queries](data/stored-procedure.md): Stored procedures
- fx [Unlimited records in SQL query](data/unlimited-records-in-sql-query.md): SQL best practices
- hw [ANSI-92 operators and functions](data/ansi-92-operators.md): SQL NULL behavior; SQL operator reference; SQL type conversion
- hw [Data types in SQL with external entities](data/ansi-92-data-types.md): ANSI-92 data types
- hw [Handle null values](data/handle-null-values.md): NULL values
- hw [INSERT and UPSERT statements in ANSI-92 queries](data/ansi-92-insert.md): Insert/upsert statement; Insert/upsert support
- hw [MySQL connection considerations](data/considerations-mysql.md): NULL values
- hw [SELECT statement in ANSI-92 queries](data/ansi-92-select.md): SELECT statement syntax
- hw [UPDATE statement in ANSI-92 queries](data/ansi-92-update.md): Update SQL statement
- hw [Upgrade to PostgreSQL 16](data/postgres16-update.md): Plan PostgreSQL upgrade; Review PostgreSQL breaking changes
- ab [Database transaction isolation level](data/isolation.md): Isolation level basics
- ab [DELETE statement in ANSI-92 queries](data/ansi-92-delete.md): Delete SQL statement
- ab [Query data using SQL](data/use-sql.md): Execute complex data operations using SQL queries within OutSystems Developer Cloud (ODC),…
- ab [SQL queries compared to OutSystems 11](data/differences-sql.md): SQL syntax differences
- ab [TextDictionary](data/textdictionary.md): Text dictionary actions
- ab [Understand ANSI-92 syntax in SQL nodes](data/ansi-92-syntax.md): ANSI-92 syntax basics; SQL query execution
- ab [Zip](data/zip.md): Zip library actions

## Modeling Data
- fx [Edit data in ODC Studio](data/edit-data.md): Edit entity data
- fx [Inefficient query count](data/inefficient-query-count.md): Optimize data fetching
- hw [Bootstrap an Entity Using an Excel File](data/excel-bootstrap.md): Bootstrap Excel blanks; Bootstrap test data Excel
- hw [Client Variable](data/client-variable.md): OutSystems ODC supports Client Variables in Mobile and Reactive Web apps for…
- hw [Create an Entity to Persist Data](data/entity-create.md): Create entity
- hw [Fetch and display data from the database in OutSystems](data/fetch-display.md): Fetch screen data; Set up List widget
- hw [Record List to Excel](data/record-list-excel.md): Export data to Excel
- hw [Sample data](data/sample-data.md): Import sample data; Reference sample data; Reset sample data
- hw [Static Entities](data/entity-static.md): Choose entity type; Entity change behavior; Static entity setup
- hw [Understanding CRUD operations in ODC](data/crud-wrappers.md): CRUD wrapper accelerator; CRUD wrapper auditing; Non-AutoNumber CRUD Ids
- hw [Use structures and records to create compound data types](data/structure-create-use.md): Compound data types
- hw [Write data to SAP OData external connection](data/sap-odata.md): Create SAP deep insert; Create SAP entity actions
- ab [Data management](data/intro--odc-data.md): ODC data management uses entities for visual data modeling and aggregates or…
- ab [Data modeling](data/modeling.md): Data model stages; Entity schema mapping
- ab [Data types and conversions](data/data-types.md): Compound data types; Data types; DateTime UTC behavior
- ab [Entities](data/entity.md): ODC entities define your database model using Entity Identifiers, AutoNumber, sequential attributes,…
- ab [External data type mapping](data/external-data-type.md): External type mapping

## File data type
- fx [Troubleshooting aggregates that use data mashup](data/data-mashup-errors.md): Troubleshoot mashup errors
- hw [Create a Calculated Attribute in an Aggregate](data/calculated-attribute-create.md): Create calculated attribute
- hw [Dynamic sort with external entities](data/dynamic-sort.md): Dynamic sort setup
- hw [File access and signed URLs](data/file-signed-urls.md): Handle expired signed URLs on idle screens; Generate signed URLs; Signed URL safe usage
- hw [File data type](data/binaries-native-cloud.md): File vs BinaryData; Migrate BinaryData
- hw [Get distinct values from the database](data/distinct.md): Aggregation functions
- ab [BinaryData](data/binarydata.md): Binary data actions
- ab [File](data/file--odc-built-in-functions.md): File built-in functions
- ab [File lifecycle](data/file-reference-lifecycle.md): Aggregate File results; File reference lifecycle; File storage operations
- ab [File system actions](data/file--odc-system-actions.md): Check file exists; Copy file ownership; Generate signed URLs
- ab [Preview file data in ODC Studio](data/file-data-preview.md): File data preview

## Aggregates
- fx [Understand test query results](data/test-query-runtime.md): Test Query results in OutSystems Developer Cloud (ODC) show why Aggregates and…
- fx [Unlimited records in Aggregate](data/unlimited-records-in-aggregate.md): Aggregate properties
- hw [Combine data from different sources using data mashup](data/data-mash.md): ODC data mashup lets you combine OutSystems entities with external data sources…
- hw [Fetch data using human language](data/fetch-data-nl.md): Human language fetch
- hw [Filter query results](data/filter-results.md): Filter aggregate data
- hw [Query data using aggregates](data/aggregate.md): Aggregate properties; Create aggregate; Multi-entity aggregate
- hw [Sort results in an aggregate](data/sort-aggregate.md): Dynamic aggregate sort; Sort aggregate data
- hw [Writing better queries in data mashup](data/queries.md): Data mashup queries cover cross-database joins, equi-join conditions, filter patterns, and aggregate…
- ab [Fetch data from the database in OutSystems](data/intro--odc-fetch-data.md): Simplifies data fetching and display from databases using Aggregates and widgets.

## Database connections
- fx [PostgreSQL connection considerations](data/considerations-postgresql.md): PostgreSQL empty text
- fx [Salesforce connection considerations](data/considerations-salesforce.md): Salesforce considerations
- fx [SAP OData connection considerations](data/considerations-sap-odata.md): SAP OData considerations
- fx [Snowflake connections in ODC](data/snowflake.md): Configure Snowflake; Snowflake limitations; Snowflake setup issues
- fx [Use custom certificates in external database connections](data/custom-certificates.md): Custom DB certificates
- hw [Azure SQL connection considerations](data/considerations-azure-sql.md): Azure SQL connections
- hw [Create connections to external data sources](data/create-connection-external-data.md): Create ODC external database connection; Manage ODC external database connections
- hw [Integrate with external data sources using Data Fabric](data/intro--odc-external-databases.md): Query external data
- ab [SQL Server connection considerations](data/considerations-sql-server.md): SQL Server permissions

## Data performance, caching
- ab [ApplicationInvalidateCache server action](data/application-invalidate-cache.md): Invalidate app cache
- ab [Best practices for data management](data/intro--odc-data-best-practices.md): Manage large data volumes; Optimize entity data
- ab [Data archiving best practice](data/data-archiving.md): Data archiving overview; Choose entity indexes; Implement historical archiving; Implement light archiving
- ab [Data purging best practice](data/data-purging.md): Purge safeguards

## Data relationships
- hw [Create a Many-to-Many Relationship](data/relationship-many-to-many.md): Many-to-many relationship in OutSystems Developer Cloud (ODC), create a junction entity and…
- hw [Create a One-to-Many Relationship](data/relationship-one-to-many.md): Supports the creation of one-to-many relationships between entities using foreign keys.
- hw [Create a One-to-One Relationship](data/relationship-one-to-one.md): One-to-one relationship
- ab [Relationships between entities](data/relationships.md): Supports the management of one-to-one, one-to-many, and many-to-many entity relationships in data…

## Querying data
- fx [Sequence of connected Aggregates](data/sequence-of-connected-aggregates.md): Multi-entity aggregate
- fx [Unused Aggregate or SQL Query](data/unused-aggregate-or-sql-query.md): Fix unused query warning
- hw [Data mashup transactions](data/transactions-data-mashup.md): Commit before mashup
- ab [Supported join types](data/supported-join-types.md): Join types

## More pages
- ab [Sync framework reference](data/sync-reference.md): ODC sync framework reference for mobile apps: OnSync system event, OnSyncStart/Complete/Error screen…
