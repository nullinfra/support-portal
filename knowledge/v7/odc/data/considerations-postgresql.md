---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/integrate_with_external_data_sources_using_data_fabric/create_connections_to_external_data_sources/postgresql_connection_considerations/"}]
---

# PostgreSQL connection considerations

Review the following consideration for a PostgreSQL connection, which covers null handling for empty text values and the data types it affects. For information about creating or editing the connection, refer to [Create connections to external data sources](create-connection-external-data.md).

## Null handling for empty text values

For PostgreSQL connections, you may encounter issues in Text data type columns when inserting an empty value, and the connection is configured to overwrite null values with default values. OutSystems recommends you set a different default value to columns of these data types, such as for Time: 00:00:00 or for Float: 0.

For more information about configuring null value handling, refer to [Handle null values](handle-null-values.md).

### Impacted data types

The following data types are impacted.

* Time
* Numeric (Any, >8)
* Numeric (>28, Any)
* Decimal (Any, >8)
* Decimal (>28, Any)
* Float4
* Float8
* Float8_range
* Real
* Double precision
* XML
* JSON
* UUID
* Pg_lsn
* Enum
