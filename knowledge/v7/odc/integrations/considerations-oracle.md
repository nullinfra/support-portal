---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/integrate_with_external_data_sources_using_data_fabric/create_connections_to_external_data_sources/oracle_connection_considerations/"}]
---

# Oracle connection considerations

Review the following considerations for an Oracle connection, including known limitations in date and time functions and how Oracle handles null values. For information about creating or editing the connection, refer to [Create connections to external data sources](../data/create-connection-external-data.md).

## Date and time interval limits

The `DiffMinutes` and `DiffSeconds` built-in functions for Oracle only allow the following maximum intervals between dates.

* Seconds: 31 years, 9 months, 9 days, 1 hour, 46 minutes, and 39 seconds
* Minutes: 1901 years, 4 months, 29 days, 10 hours, 39 minutes, and 59 seconds

## Null handling

Oracle treats empty strings as NULL values. When inserting or updating a nullable text attribute with a value, Oracle stores NULL regardless of the Null Behavior configuration.

For more information about configuring null value handling, refer to [Handle null values](../data/handle-null-values.md).
