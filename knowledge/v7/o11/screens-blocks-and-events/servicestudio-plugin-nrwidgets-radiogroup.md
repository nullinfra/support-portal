---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/designing_screens/radio_group/"}]
---

# Radio group

Radio Group is a widget that groups two or more Radio Buttons. Set the variable that holds the value of the selected option in the **Variable** property of Radio Group. This value usually comes from a Static Entity. The value of **Variable** depends on which Radio Button the user selects.

The Radio Group widget is supported in **Platform Server** version 11.8.0 or higher.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Variable</td><td>Holds the value entered by the user.</td><td>Yes</td><td></td><td></td></tr><tr><td>Mandatory</td><td>Boolean literal or expression that defines if the widget is required.</td><td>Yes</td><td>False</td><td></td></tr><tr><td>Enabled</td><td>Boolean literal or expression that defines if the widget is editable.</td><td></td><td>True</td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td>"radio-group"</td><td></td></tr><tr><th colspan="5">Attributes</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property will not be validated by the platform.<br/><br/>Duplicated properties are not allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is created as property="property". For example, the nowrap property does not require a value, therefore nowrap="nowrap" is added.</td></tr></tbody></table>

## Events

| Name | Description | Mandatory | Observations |
| --- | --- | --- | --- |
| On Change | Screen action to be executed or a screen to navigate to when the value of the element changes. | | |
| Transition | Transition effect applied when navigating to another screen. | | By default defined at module level. |
| Event | JavaScript or custom event to be handled. | | |
| Handler | JavaScript event handler. | | |

## Runtime properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Id | Identifies the widget instance at runtime (HTML 'id' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |
| Valid | False when required inputs are not present or the input value does not comply with the defined data type. You can override this property value when performing custom validations. | | Boolean | |
| ValidationMessage | Message describing the built-in validation constraints not satisfied when 'Valid' is False. You can override this property value when performing custom validations. | | Text | |

## Accessibility – WCAG 2.2 AA compliance {#accessibility}

From Platform Server 11.43.0, [enable built-in WCAG 2.2 AA compliance](intro--product-accessibility.md#enable-widgets) to ensure this widget complies with WCAG 2.2 AA accessibility standards. No further changes are required. If you customize the widget, validate your implementation to confirm it still meets accessibility requirements.
