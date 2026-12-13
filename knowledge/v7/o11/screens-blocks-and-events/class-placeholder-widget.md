---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/designing_screens/placeholder_widget/"}]
---

# Placeholder Widget

Reserves space in your block for filling when the block is used.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Description</td><td>Text documenting the widget.</td><td></td><td></td><td>Useful for documentation purpose.<br/>The maximum size of this property is 2000 characters.</td></tr><tr><td>Align</td><td>Specifies the horizontal alignment of the widgets inside this widget.</td><td>Yes</td><td></td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td></td><td></td></tr><tr><td>Is Ajax Refreshed</td><td>Read-only property informing if the placeholder, or one of its containers, is refreshed by an Ajax Refresh.</td><td>Yes</td><td>No</td><td>This is useful to understand the placeholders design in the web block regarding refreshing their content.</td></tr><tr><th colspan="5">Extended Properties</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property will not be validated by the platform.<br/><br/>Duplicated properties are not allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is created as property="property". For example, the nowrap property does not require a value, therefore nowrap="nowrap" is added.</td></tr></tbody></table>

## Runtime Properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Id | Identifies the widget instance at runtime (HTML 'id' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |
