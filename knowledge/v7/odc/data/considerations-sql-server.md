---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/integrate_with_external_data_sources_using_data_fabric/create_connections_to_external_data_sources/sql_server_connection_considerations/"}]
---

# SQL Server connection considerations

Review the following consideration for a SQL Server connection. For information about creating or editing the connection, refer to [Create connections to external data sources](create-connection-external-data.md).

## Database user permissions

The database user of a SQL Server connection must have the following permissions on the connected database. ODC uses them to read the approximate row count of each table and optimize queries.

* **SQL Server 2019 and earlier:** `VIEW DATABASE STATE` and `VIEW DEFINITION`
* **SQL Server 2022 and later:** `VIEW DATABASE PERFORMANCE STATE` and `VIEW SECURITY DEFINITION`
