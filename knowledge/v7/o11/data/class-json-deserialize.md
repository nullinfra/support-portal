---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/logic/implementing_logic/logic_tools/json_deserialize/"}]
---

# JSON Deserialize

JSON Deserialize converts JSON string to one of the following data types:

* Entity or Static Entity
* Structure
* List

## Properties

| Name | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- |
| Name | Identifies an element in the scope where it is defined, like a screen, action, or module. | Yes | | |
| Description | Text that documents the element. | | | Useful for documentation purpose.; The maximum size of this property is 2000 characters. |
| JSON String | JSON string with the data to be deserialized to a Record or List. | Yes | | |
| Data Type | List or Structure of the data in the JSON string. If you want to add a Record composed of Attributes of several Entities, create a Structure first. | Yes | | |
| Date Format | Date format used in the JSON string. | Yes | 2014-01-01T00:00:00Z (ISO) | |

## Runtime Properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Data | The Record or List with the JSON data. | | Record, Record List | |

## Additional notes

Check [JSON Serialize](class-json-serialize.md#notes) for additional remarks on the JSON Deserialize/Serialize operations.
