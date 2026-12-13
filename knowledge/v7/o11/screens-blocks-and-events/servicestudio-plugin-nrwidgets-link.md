---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/designing_screens/link/"}]
---

# Link

Displays a hyperlink that users can click or tap to trigger an action, submit data or navigate to another screen.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Confirmation Message</td><td>Text literal or expression to define the confirmation message displayed after clicking this widget.</td><td></td><td></td><td></td></tr><tr><td>Enabled</td><td>Boolean literal or expression that defines if the widget is editable.</td><td></td><td>True</td><td></td></tr><tr><td>Visible</td><td>Boolean literal or expression that defines if the widget is displayed.</td><td>Yes</td><td>True</td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td></td><td></td></tr><tr><th colspan="5">Attributes</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property will not be validated by the platform.<br/><br/>Duplicated properties are not allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is created as property="property". For example, the nowrap property does not require a value, therefore nowrap="nowrap" is added.</td></tr></tbody></table>

## Events

| Name | Description | Mandatory | Observations |
| --- | --- | --- | --- |
| On Click | Screen action to be executed or a screen to navigate to when the widget is clicked. | Yes | |
| Built-in Validations | Set to Yes to enable built-in validations for widgets that share the same form or screen with this widget. | | |
| Transition | Transition effect applied when navigating to another screen. | | By default defined at module level. |
| Event | JavaScript or custom event to be handled. | | |
| Handler | JavaScript event handler. | | |

## Runtime properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Id | Identifies the widget instance at runtime (HTML 'id' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |

## Accessibility – WCAG 2.2 AA compliance {#accessibility}

From Platform Server 11.43.0, [enable built-in WCAG 2.2 AA compliance](intro--product-accessibility.md#enable-widgets) to ensure this widget complies with WCAG 2.2 AA accessibility standards. No further changes are required. If you customize the widget, validate your implementation to confirm it still meets accessibility requirements.
