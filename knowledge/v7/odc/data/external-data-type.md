---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/integrate_with_external_data_sources_using_data_fabric/external_data_type_mapping/"}]
---

# External data type mapping

When integrating external data sources, OutSystems Developer Cloud (ODC) automatically maps data types to ensure compatibility. This article provides the definitive reference tables showing how data types from SQL Server, Oracle, PostgreSQL, Salesforce, and SAP correspond to internal OutSystems types.

## SQL data type mapping

ODC uses an internal SQL type system to manage and map data types across different sources. This system ensures that data flows consistently between:

* The **data types used in external systems** (e.g., SQL Server, Oracle, PostgreSQL, Salesforce, SAP OData)
* The **types used in SQL nodes**, expressions, and aggregates
* The **OutSystems data types** used in your app logic

This mapping supports key features like aggregates, data mashups, and SQL queries. In most cases, ODC handles type compatibility for you—especially when retrieving data or binding it to widgets. However, **you may need to handle type conversion manually** in certain situations:

* In **SQL nodes**, use the [CAST operator](ansi-92-operators.md#type-conversion) of ANSI-92 to convert values to the expected type.
* In **expressions and aggregate filters**, use [built-in data conversion functions](../logic/data-conversion.md) like `TextToInteger()` or `DecimalToText()` to ensure type compatibility, when necessary.
* In **data mashups**, types from different sources are matched automatically when possible, but you may need conversions when combining or comparing values in logic.

The table below shows how common SQL node types map to OutSystems and external system data types.

For more on converting values, see:

* [Type conversion (SQL)](ansi-92-operators.md#type-conversion)
* [Convert data types (expressions)](../logic/convert-data-types.md)

Only the data types that have a mapping are supported. Data types not present in the following tables aren't yet supported.

| Type in SQL queries | OutSystems Data Type | Microsoft SQL Server | MySQL | Oracle | PostgreSQL | Salesforce | SAP OData | Snowflake |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BOOLEAN | Boolean | BIT
DECIMAL(1,0)
NUMERIC(1,0) | BIT(1)
BOOL
TINYINT(1) | NUMBER(1, 0) | BIT(1)
BOOL | BIT | | BOOLEAN |
| TINYINT | Integer | TINYINT | TINYINT | | | | | |
| SMALLINT | Integer | SMALLINT | SMALLINT | | INT2
SMALLSERIAL | | | |
| INTEGER | Integer | INT | INT
MEDIUMINT | | INT4
SERIAL | | INT | |
| BIGINT | Long Integer | BIGINT | BIGINT
BIT(>1) | | BIGSERIAL
INT8 | | | |
| DECIMAL(p, s) | Decimal
Integer (if p < 10 and s = 0)
Long Integer (if p = 10-18 and s = 0)
Text (if p > 28 or s > 8) | DECIMAL(p, s) | DECIMAL(p, s) | NUMBER(p, s) | MONEY
NUMERIC(p, s) | | DECIMAL | NUMBER(p, s)
NUMERIC(p, s) |
| DECIMAL(38, 0) | Text | | | | | | | TINYINT [NUMBER(38,0)]
SMALLINT [NUMBER(38,0)]
INT [NUMBER(38,0)]
INTEGER [NUMBER(38,0)]
BYTEINT [NUMBER(38,0)]
BIGINT [NUMBER(38,0)] |
| NUMERIC
(p, s) | Decimal
Integer (if p < 10 and s = 0)
Long Integer (if p = 10-18 and s = 0)
Text (if p > 28 or s > 8) | NUMERIC(p, s) | NUMERIC(p, s) | NUMBER(p, s) | | | | |
| FLOAT
REAL | Text | REAL | FLOAT | FLOAT
REAL | FLOAT4 | | | |
| DOUBLE | Text | FLOAT | REAL | | FLOAT8 | FLOAT | | FLOAT
FLOAT4
FLOAT8
REAL
DOUBLE
DOUBLE PRECISION |
| CHAR | Text | CHAR
NCHAR | CHAR | CHAR
NCHAR | BPCHAR | | | |
| VARCHAR | Text | DATETIMEOFFSET
NTEXT
TEXT
UNIQUEIDENTIFIER
VARCHAR
XML | ENUM
JSON
SET
TINYTEXT
UUID
VARCHAR | CLOB
LONG
NCLOB
NVARCHAR
ROWID
UROWID
VARCHAR | ENUM
JSON
PG_LSN
TEXT
UUID
VARCHAR
XML | UUID
VARCHAR | UUID
VARCHAR | TIMESTAMP_TZ
CHAR [VARCHAR(1)]
CHARACTER [VARCHAR(1)]
VARCHAR(p)
STRING [VARCHAR(65536)]
TEXT [VARCHAR(65536)] |
| BINARY | Binary Data | BINARY | BINARY | BLOB | BYTEA | | | BINARY [BINARY(65536)]
VARBINARY [BINARY(65536)] |
| VARBINARY | Binary Data | IMAGE
VARBINARY | BLOB
LONGBLOB
MEDIUMBLOB
TINYBLOB
VARBINARY | RAW | | | | |
| DATE | Date | DATE | DATE
YEAR | DATE | DATE | DATE | DATE | DATE |
| TIME | Text | TIME | TIME | | TIME | TIME | TIME | TIME |
| TIMESTAMP | DateTime | DATETIME
DATETIME2
SMALLDATETIME | DATETIME
TIMESTAMP | TIMESTAMP | TIMESTAMP | TIMESTAMP | | TIMESTAMP_NTZ
TIMESTAMP_LTZ |
| No official support. Attributes may not appear or may exhibit unexpected behavior. | No official support. Attributes may not appear in the ODC Portal or may exhibit unexpected behavior. | Other data types | Other data types | Other data types | Other data types | Other data types | Other data types | |

## SAP BAPI data type mapping

| SAP BAPI | OutSystems data type |
| --- | --- |
| SSTRING
STRING
CHAR
LANG
UNIT
NUMC
DEC (Any, >8)
DEC (>28, Any)
CURR (Any, >8)
CURR (>28, Any)
QUAN (Any, >8)
QUAN (>28, Any)
CLNT
CUKY
LCHR
LRAW
FLTP
RAW
RAWSTRING
GEOM_EWKB | Text |
| INT1
INT2
INT4
ACCP
PREC
DEC (1-9, 0)
CURR (1-9, 0)
QUAN (1-9, 0)
NUMC | Integer |
| DEC (10-18, 0)
CURR (10-18, 0)
QUAN (10-18, 0)
NUMC | Long Integer |
| DEC (19-28, 0-8)
DEC (1-18, 1-8)
CURR (19-28, 0-8)
CURR (1-18, 1-8)
QUAN (19-28, 0-8)
QUAN (1-18, 1-8) | Decimal |
| DATN
DATS | Date |
| TIMN
TIMS | Time |
| INT8
DECFLOAT16
DECFLOAT3
UTCLONG | Currently not supported and won't appear in ODC Portal. |
| Other data types | No official support. Attributes may not appear in the ODC Portal or may exhibit unexpected behavior. |

## Salesforce custom columns mapping {#salesforce-custom-columns-mapping}

Although Salesforce supports multiple data types in the built-in tables, the following mapping are for the custom columns:

| Type in SQL queries | OutSystems data type | Salesforce data type |
| --- | --- | --- |
| BOOLEAN | Boolean | BOOLEAN (must have a default value) |
| FLOAT
REAL | Text | TINYINT
SMALLINT
INT
BIGINT
FLOAT
DECIMAL
DOUBLE
NUMERIC |
| VARCHAR | Text | BINARY
BIT
UUID
VARCHAR |
| DATE | Date | DATE |
| TIME | Text | TIME |
| TIMESTAMP | Timestamp | TIMESTAMP |

## Snowflake data type mapping

The Snowflake timestamp with timezone data type (TIMESTAMP_TZ) is mapped to Text in ODC.
Values are returned in the format `yyyy-MM-dd HH:mm:ss.SSS ZZ` (e.g. `2020-03-12 01:02:03.123 +0200`).
