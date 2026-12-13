---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/adding_data_and_logic/script/"}]
---

# Script

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Description</td><td>Text that documents the element.</td><td></td><td></td><td>Useful for documentation purpose.<br/>The maximum size of this property is 2000 characters.</td></tr><tr><td>Public</td><td>Set to Yes to allow the element to be added as dependency by other modules.</td><td>Yes</td><td>No</td><td></td></tr><tr><td>Runtime Path</td><td>Path to the script.</td><td>Yes</td><td></td><td></td></tr><tr><td>Original Name</td><td>Name of the element as defined in the module which implements it (producer module). This property is read-only.</td><td>Yes</td><td></td><td>This property is only visible for referenced elements.</td></tr><tr><td>JavaScript</td><td>JavaScript associated with this element.</td><td></td><td></td><td>Click on "..." to edit the property value.</td></tr><tr><th colspan="5">Required Scripts</th></tr><tr><td>Required Script</td><td>Script(s) required by the element.</td><td></td><td></td><td></td></tr></tbody></table>

## Runtime Properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| URL | The runtime URL of the script. | Yes | Text | |
