---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/traditional_web/web_interfaces/designing_screens/input_password_widget/"}]
---

# Input Password Widget

Applies only to Traditional Web Apps.

Field that holds the data typed by the user masking its content.

At runtime, the value typed by the user will be validated against the variable data type.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Variable</td><td>Holds the value entered by the user.</td><td>Yes</td><td></td><td>The variable data type must be Text.</td></tr><tr><td>Validation Parent</td><td>Specifies an Edit Record widget. Widgets with the same Validation Parent are validated as a group.</td><td></td><td></td><td></td></tr><tr><td>Mandatory</td><td>Boolean literal or expression that defines if the user input is required.</td><td>Yes</td><td>No</td><td></td></tr><tr><td>Password Type</td><td>Type of values the user can insert: Numeric or Text (alphanumeric).</td><td>Yes</td><td>Text</td><td></td></tr><tr><td>Max. Length</td><td>Maximum number of characters allowed.</td><td></td><td></td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td></td><td></td></tr><tr><td>Visible</td><td>Boolean literal or expression that defines if the widget is displayed.</td><td></td><td>Yes</td><td></td></tr><tr><td>Enabled</td><td>Boolean literal or expression that defines if the widget is editable.</td><td></td><td>Yes</td><td></td></tr><tr><th colspan="5">Extended Properties</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property will not be validated by the platform.<br/><br/>Duplicated properties are not allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is created as property="property". For example, the nowrap property does not require a value, therefore nowrap="nowrap" is added.</td></tr><tr><th colspan="5">On Change</th></tr><tr><td>Destination</td><td>Screen action to be executed or a screen to navigate to when the value of the element changes.</td><td></td><td></td><td>It might be necessary to specify additional input arguments.</td></tr></tbody></table>

## Runtime Properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Valid | False when required inputs are not present or the input value does not comply with the defined data type. You can override this property value when performing custom validations. | | Boolean | |
| ValidationMessage | Message describing the built-in validation constraints not satisfied when 'Valid' is False. You can override this property value when performing custom validations. | | Text | |
| Id | Identifies the widget instance at runtime (HTML 'id' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |
