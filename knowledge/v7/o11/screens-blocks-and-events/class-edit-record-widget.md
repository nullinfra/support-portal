---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/traditional_web/web_interfaces/designing_screens/edit_record_widget/"}]
---

# Edit Record Widget

Applies only to Traditional Web Apps.

Allows the user to create or edit a single record of an Entity or a Structure.

The layout of the Edit Record widget is implemented in a tabular way, which limits the organization of the inputs and its captions. The [Form widget](servicestudio-plugin-widgets-form.md) implements the same functionality with a more flexible layout.

Use the [Form widget](servicestudio-plugin-widgets-form.md) instead of the Edit Record widget to create or edit a single record of an Entity or a Structure.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Source Record</td><td>Current record being edited in the widget.</td><td></td><td></td><td>The expression used in this property (if present) is evaluated only when the web screen is loading, immediately after the Screen Preparation.<br/>This property is always evaluated, even when the widget is inside an If widget.</td></tr><tr><td>Record Definition</td><td>Entity or structure that defines the internal values of the widget.</td><td>Yes</td><td></td><td></td></tr><tr><td>Display Columns</td><td>Specifies if the widget presents records in one or two columns.</td><td>Yes</td><td>1</td><td></td></tr><tr><td>Label Width</td><td>Width of the label in columns. Other accepted units are pixels(px), points(pt), or percentage(%). Overrides the style sheet definition.</td><td></td><td></td><td></td></tr><tr><td>Cell Height</td><td>Height of cells in the table in pixels. Other accepted units are points(pt) or percentage(%). Overrides the style sheet definition.</td><td></td><td></td><td></td></tr><tr><td>Cell Spacing</td><td>Space between cells in pixels. Overrides the style sheet definition.</td><td></td><td></td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td>"EditRecord"</td><td></td></tr><tr><td>Label Style</td><td>Specifies one or more style classes to apply to labels. Separate multiple values with spaces.</td><td></td><td>"EditRecord_Caption"</td><td></td></tr><tr><td>Value Style</td><td>Specifies one or more style classes to apply to values. Separate multiple values with spaces.</td><td></td><td>"EditRecord_Value"</td><td></td></tr><tr><th colspan="5">Extended Properties</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property will not be validated by the platform.<br/><br/>Duplicated properties are not allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is created as property="property". For example, the nowrap property does not require a value, therefore nowrap="nowrap" is added.</td></tr></tbody></table>

## Runtime Properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Record | Current record being edited in the widget. | | Record | |
| Valid | False when the Valid runtime property of one or more widgets grouped by the Edit Record is False. | Yes | Boolean | |
| Id | Identifies the widget instance at runtime (HTML 'id' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |
