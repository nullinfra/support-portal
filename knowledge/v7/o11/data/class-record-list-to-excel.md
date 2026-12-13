---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/logic/implementing_logic/logic_tools/record_list_to_excel/"}]
---

# Record List To Excel

Converts a Record List to an Excel file. You can use the output file for download or you can send it as an email attachment, for example. The Record List to Excel action executes exclusively on the server-side and must be used within a Server Action.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Description</td><td>Text that documents the element.</td><td></td><td></td><td>Useful for documentation purpose.<br/>The maximum size of this property is 2000 characters.</td></tr><tr><td>Record List</td><td>Holds the list of records to be exported to an Excel file.</td><td>Yes</td><td></td><td></td></tr><tr><th colspan="5">Attributes</th></tr><tr><td>Attribute</td><td>Record attribute(s) to include in the export.</td><td>Yes</td><td></td><td></td></tr></tbody></table>
