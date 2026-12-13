---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/designing_screens/list_action/"}]
---

# List Action

Applies to Mobile Apps and Reactive Web Apps only

Defines the behavior when swiping the correspondent [List Item](servicestudio-plugin-nrwidgets-listitem.md), which can be executing a screen action or navigating to another screen.

To insert a new List Action, select the List Item and then click on the toolbar button according to the desired swipe direction for your List Action &#8212; "Swipe Right Action" or "Swipe Left Action":

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Visible</td><td>Boolean literal or expression that defines if the widget is displayed.</td><td>Yes</td><td>True</td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td>"list-item-action"</td><td>The first list action added to the Right Actions/Left Actions list item placeholder will have an additional style class 'list-item-action-primary'; subsequent list actions will have an additional style class 'list-item-action-default'.</td></tr><tr><th colspan="5">Attributes</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property will not be validated by the platform.<br/><br/>Duplicated properties are not allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is created as property="property". For example, the nowrap property does not require a value, therefore nowrap="nowrap" is added.</td></tr></tbody></table>

## Events

| Name | Description | Mandatory | Observations |
| --- | --- | --- | --- |
| On Click | Screen action to be executed or a screen to navigate to when the widget is clicked. | Yes | |
| Transition | Transition effect applied when navigating to another screen. | | By default defined at module level. |
| Event | JavaScript or custom event to be handled. | | |
| Handler | JavaScript event handler. | | |

## Runtime Properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Id | Identifies the widget instance at runtime (HTML 'id' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |
