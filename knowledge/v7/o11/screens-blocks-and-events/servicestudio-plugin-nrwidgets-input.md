---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/designing_screens/input/"}]
---

# Input

Field that holds the data entered by the user.

At runtime, the value typed by the user is validated against the variable data type.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Variable</td><td>Holds the value entered by the user.</td><td>Yes</td><td></td><td></td></tr><tr><td>Prompt</td><td>Text hint that describes the expected value for the input. Hides when the field has focus or is no longer empty.</td><td></td><td></td><td></td></tr><tr><td>Input Type</td><td>Input element type. Allows a better input control and extra functionality.</td><td>Yes</td><td>Text</td><td>Available types: Text, Password, Number, Time, Date, Date Time, Phone, Email, Search.</td></tr><tr><td>Max. Length</td><td>Maximum number of characters allowed.</td><td></td><td>50</td><td></td></tr><tr><td>Mandatory</td><td>Boolean literal or expression that defines if the widget is required.</td><td>Yes</td><td>False</td><td></td></tr><tr><td>Enabled</td><td>Boolean literal or expression that defines if the widget is editable.</td><td></td><td>True</td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td>"form-control"</td><td></td></tr><tr><th colspan="5">Attributes</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property will not be validated by the platform.<br/><br/>Duplicated properties are not allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is created as property="property". For example, the nowrap property does not require a value, therefore nowrap="nowrap" is added.</td></tr></tbody></table>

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

## Additional notes

### Rendering empty values

If a variable associated with an Input widget doesn't have a defined value, the widget will be rendered by default with no content.

If you would like to show the default value for the associated variable type (e.g. show "0" in the widget for a variable of type Integer) when there's no defined value for the variable, add the following custom attribute to the widget in the properties editor:

* Property: **show-default-value**
    Value: **true**

## Accessibility – WCAG 2.2 AA compliance {#accessibility}

From Platform Server 11.43.0, [enable built-in WCAG 2.2 AA compliance](intro--product-accessibility.md#enable-widgets) to ensure this widget complies with WCAG 2.2 AA accessibility standards. No further changes are required. If you customize the widget, validate your implementation to confirm it still meets accessibility requirements.
