---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/integrate_with_external_data_sources_using_data_fabric/handle_null_values/"}]
---

# Handle null values

To handle null values while integrating with external systems, administrators must assign new values to represent null values in external databases. You can use the following options to handle null values.

* Overwrite database NULL values(default option):
    * When writing data, ODC stores default values instead of null values in external databases.
    * When reading data, ODC reads null values as default values.
* Keep database NULL values:
    * When writing data, ODC stores null values in external databases.
    * When reading data, ODC reads null values as default values.

Administrators can define handling null values at either connection or entity level:

* Connection level: All entities in the connection are impacted
* Entity level: Only the selected entity that defines the unique behavior of the selected entity is impacted

An entity level configuration takes priority over the connection level.

Null behavior doesn't apply to primary and foreign keys. They keep null values in the database.

Null behavior applies to SQL Nodes with external entities when using [SELECT](ansi-92-select.md) but only if the external entity is set as the output type.
When using a structure as the output type, null values will be converted to the default values configured on the structure attributes. If no default value is configured for a given structure attribute, then the default value for the OutSystems [data type](data-types.md) applies.

Data manipulation statements such as [INSERT/UPSERT](ansi-92-insert.md) and [UPDATE](ansi-92-update.md) will not convert default values to null values, they will be passed without modification to the external system. However, it is possible to implement this conversion using the `NULLIF` function, for more information please see [Conditional functions and operators](ansi-92-operators.md#conditional-functions).

## Default value configuration

Administrators must configure default values. ODC suggests default values for every data type, which admins can change. Administrators can configure default values at the connection and attribute level.

* Connection level: All nullable attributes of all entities in the connection.
* Attribute level: All selected attribute defines unique behavior for the selected attribute.

Attribute level configuration takes priority over the connection level.

## Non-relational databases

The null behavior configuration functions as follows:

* Null behavior: Keep the database null values. This cannot be modified.
* Default values: Add or configure or select the default values.
