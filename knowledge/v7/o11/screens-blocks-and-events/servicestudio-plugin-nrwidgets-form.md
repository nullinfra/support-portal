---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/designing_screens/form/"}]
---

# Form

Allows to create, show or edit a single record of an Entity or a Structure.

The layout of this widget is flexible, allowing you to organize the widgets inside the way you need.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it's defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td>"form card"</td><td></td></tr><tr><th colspan="5">Attributes</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property isn't validated by the platform.<br/><br/>Duplicated properties aren't allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is property="property". For example, the nowrap property doesn't require a value, therefore its property is nowrap="nowrap".</td></tr></tbody></table>

## Events

| Name | Description | Mandatory | Observations |
| --- | --- | --- | --- |
| Event | JavaScript or custom event to handle. | | |
| Handler | JavaScript event handler. | | |

## Runtime properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Id | Identifies the widget instance at runtime (HTML 'id' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |
| Valid | False when at least one of the widgets grouped by the form has its valid property evaluated as False. | Yes | Boolean | |

## Accessibility – WCAG 2.2 AA compliance

The default version of this pattern complies with WCAG 2.2 AA accessibility standards. No changes or manual work are required. If you customize the pattern, validate your implementation to confirm it still meets accessibility requirements.
