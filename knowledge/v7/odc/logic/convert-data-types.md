---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/data_management/convert_data_types/"}]
---

# Convert data types

OutSystems enables the conversion between different data types. This can be made implicitly, or explicitly by using data type conversion functions. You apply a conversion by describing it to Mentor Studio and validating the result, or by choosing the conversion manually in ODC Studio.

## Convert a data type with Mentor Studio

Convert a data type by describing the element and the target data type in Mentor Studio, and validate the conversion where the element is used before you publish.

In your prompt, include the following:

* The element
* The source data type
* The target data type

Alternatively, paste the data type warning that ODC Studio shows.

For example, the following sentence is a prompt:

* "Fix the 'Data Type Mismatch' warning that appears when the Text variable TicketIdText is assigned to the TicketId attribute of type Ticket Identifier."

### Validate the conversion

The platform guarantees that the model is valid, and you decide whether the conversion is correct for your data. Check the following against the tables on this page:

* A conversion that isn't in the implicit conversion table uses the explicit function for the source and target types, such as `TextToDecimal` or `DateTimeToDate`.
* The function returns the target data type. `TextToIdentifier` returns a Text Identifier only. For an entity identifier of type Long Integer, the conversion chains two functions, such as `LongIntegerToIdentifier(TextToLongInteger(TicketIdText))`.
* An implicit conversion from Decimal to Integer truncates the decimals. If the decimals matter, the logic doesn't convert implicitly.
* An implicit conversion from one Entity Identifier to the identifier of another Entity displays a warning. The warning is intended only when the two identifiers represent the same record.
* No data type mismatch warning remains on the element after the change.

## Convert a data type manually in ODC Studio

To convert a data type manually, use implicit conversion where the following table allows it, and use an explicit conversion function everywhere else.

## Implicit conversion functions

OutSystems automatically converts values of the following types:

| Expected Type | Accepted Types | Notes |
| --- | --- | --- |
| Boolean | - | |
| Currency | Decimal, Integer, Boolean, Entity Identifier(Integer) | |
| Date | Date Time | |
| Date Time | Date, Text, Time | |
| Integer | Decimal, Boolean, Currency, Entity Identifier(Integer) | When converting Decimal to Integer implicitly, the decimals are truncated. |
| Long Integer | Long Integer, Integer, Decimal, Boolean, Currency, Entity Identifier(Integer), Entity Identifier(Long Integer) | |
| Decimal | Integer, Boolean, Currency, Entity Identifier(Integer) | |
| Entity Identifier | Entity Identifier | A certain Entity Identifier can be converted into another Entity's Identifier, but a warning is displayed. |
| Email | Text, Phone Number, Integer, Decimal, Boolean, Currency, Entity Identifier(Integer), Entity Identifier(Text), Date Time, Date, Time | |
| Phone Number | Text, Email, Integer, Decimal, Boolean, Currency, Entity Identifier(Integer), Entity Identifier(Text), Date Time, Date, Time | |
| Text | Integer, Decimal, Boolean, Currency, Phone Number, Email, Entity Identifier(Integer), Entity Identifier(Text) | |

## Explicit conversion functions

To convert values from one data type to another use data type conversion functions.

Here is a summary about the possible explicit conversions:

| From | To | Function |
| --- | --- | --- |
| Boolean | Integer
Text | BooleanToInteger
BooleanToText |
| Date | Date Time
Text | DateToDateTime
DateToText |
| Date Time | Date
Text
Time | DateTimeToDate
DateTimeToText
DateTimeToTime |
| Integer | Boolean
Decimal
Text
Integer Identifier | IntegerToBoolean
IntegerToDecimal
IntegerToText
IntegerToIdentifier |
| Long Integer | Long Integer Identifier
Integer
Text | LongIntegerToIdentifier
LongIntegerToInteger
LongIntegerToText |
| Decimal | Boolean
Integer
Long Integer
Text | DecimalToBoolean
DecimalToInteger
DecimalToLongInteger
DecimalToText |
| Entity Identifier (Integer) | Integer | IdentifierToInteger |
| Entity Identifier (Long Integer) | Long Integer | IdentifierToLongInteger |
| Entity Identifier (Text) | Text | IdentifierToText |
| Text | Date
Date Time
Decimal
Integer
Long Integer
Time
Text Identifier | TextToDate
TextToDateTime
TextToDecimal
TextToInteger
TextToLongInteger
TextToTime
TextToIdentifier |
| Time | Text | TimeToText |
| Any data type | Object | ToObject |

For the parameters and output of each function, and for the functions that check whether a conversion is possible, such as `TextToLongIntegerValidate`, refer to [Data Conversion](data-conversion.md).

To learn more about how to convert values from one data type to another, refer to [aggregate](../data/aggregate.md).

## Related resources

The following resources describe prompt examples, the steps to prompt Mentor Studio, and what the platform guarantees.

* For more prompt examples, refer to [Prompts for Mentor Studio](../ai-and-mentor/prompts--odc-mentor-studio.md#fix-errors-and-warnings).
* For the requirements and the steps to prompt Mentor Studio and review the change, refer to [Modify an app with AI in ODC Studio](../studios-and-getting-started/modify-app.md) and [Review and accept the plan](../studios-and-getting-started/how-it-works.md#accept-plan).
* For what the platform guarantees and what you validate, refer to [Platform guarantees and AI interpretation](../ai-and-mentor/odc-ai-and-platform.md).
