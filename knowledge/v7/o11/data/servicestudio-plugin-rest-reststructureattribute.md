---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/integration_with_external_systems/rest_apis/consumed_rest_api/structure_attribute_rest_api_method/"}]
---

# Structure Attribute - REST API Method

Attribute of structure used in input and output arguments of REST API Methods.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Description</td><td>Text that documents the element.</td><td></td><td></td><td>Useful for documentation purpose.<br/>The maximum size of this property is 2000 characters.</td></tr><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Label</td><td>Text literal or expression used as a tooltip when hovering the image or displayed when the image cannot be displayed.</td><td></td><td></td><td></td></tr><tr><td>Data Type</td><td>The attribute data type.</td><td>Yes</td><td></td><td></td></tr><tr><td>Length</td><td>Maximum size of the attribute in characters.</td><td></td><td></td><td></td></tr><tr><td>Decimals</td><td>Number of decimal places.</td><td></td><td></td><td>Only available when data type is Decimal (mandatory).</td></tr><tr><td>Is Mandatory</td><td>Set to Yes to require for a value to be set.</td><td>Yes</td><td></td><td></td></tr><tr><th colspan="5">Advanced</th></tr><tr><td>Default Value</td><td>Initial value of this element. If undefined, the default value of the data type is used.</td><td></td><td></td><td></td></tr><tr><td>Name in JSON</td><td>Name to use when sending this attribute in the payload of the request.</td><td></td><td></td><td></td></tr></tbody></table>
