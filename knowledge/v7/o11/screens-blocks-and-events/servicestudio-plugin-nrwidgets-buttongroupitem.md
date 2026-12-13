---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/designing_screens/button_group_item/"}]
---

# Button Group Item

Applies to Mobile Apps and Reactive Web Apps only

The ButtonGroupItem is an individual button that represents an option within a Button Group widget. The Button Group Item must be used with a Button Group widget (unlike the Button widget, which is an interface element on its own).

When you drag the Button Group widget into the Main Content area of your application's screen, by default, the widget contains 3 Button Group Items. You can add or delete as many Button Group Items as required and customize their properties as you wish.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it's defined, such as a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Value</td><td>Value assigned to the Button Group widget variable when the user select this item.</td><td>Yes</td><td></td><td></td></tr><tr><td>Enabled</td><td>Boolean literal or expression that defines if the widget is editable.</td><td></td><td>True</td><td></td></tr><tr><td>Visible</td><td>Boolean literal or expression that defines whether to display the widget or not.</td><td>Yes</td><td>True</td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td>"button-group-item"</td><td></td></tr><tr><th colspan="5">Attributes</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property isn't validated by the platform.<br/><br/>Duplicated properties aren't allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is property="property". For example, the nowrap property doesn't require a value, therefore the property is nowrap="nowrap".</td></tr></tbody></table>

## Events

| Name | Description | Mandatory | Observations |
| --- | --- | --- | --- |
| Event | JavaScript or custom event to handle. | | |
| Handler | JavaScript event handler. | | |

## Runtime properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Id | Identifies the widget instance at runtime (HTML 'IDA' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |
