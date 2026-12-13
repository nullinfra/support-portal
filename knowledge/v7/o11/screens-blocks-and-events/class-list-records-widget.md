---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/traditional_web/web_interfaces/designing_screens/list_records_widget/"}]
---

# List Records Widget

Applies only to Traditional Web Apps.

List Records widget displays the records in a list layout. After you drag this widget to the Screen, you need to supply data to it and set up how records show.

Here are some additional notes.

1. Find List Records in the widget toolbox and drag it to the main editor, just like other widgets.
1. Use the **Line Separator** property to set up how the list shows in the Screen. You can separate the records by a new line, bullets, or not separate them at all.
1. The **Preparation** Action is often used to supply data to the widgets in Traditional Web App.
1. In our example, we dragged the FirstName and LastName Attributes from the related Entity to the List Widget to get a full name in one line. We set the **Line Separator** to **New Line**. The main editor shows a preview of the list, but make sure you try it out by publishing your app as well.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Source Record List</td><td>Current list of records displayed by the widget.</td><td>Yes</td><td></td><td>The expression used in this property (if present) is evaluated when a widget runtime property is first used (e.g. an expression using the list Length runtime property) or when the widget is rendered.</td></tr><tr><td>Empty Message</td><td>Text displayed in the first row of the widget when there are no records to show.</td><td></td><td>"No items to show..."</td><td></td></tr><tr><td>Line Separator</td><td>Type of separator to display between records.</td><td>Yes</td><td>New Line</td><td>Possible values are: None, New Line and Bullets.</td></tr><tr><td>Line Count</td><td>Maximum number of rows to display in this widget.</td><td>Yes</td><td>50</td><td></td></tr><tr><td>Start Index</td><td>Index of the first List item to iterate. Can be an expression.</td><td>Yes</td><td>0</td><td>The expression used in this property (if present) is evaluated before the web screen preparation.</td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td>"ListRecords"</td><td></td></tr><tr><td>Empty Message Style</td><td>Style applied to the text defined in the Empty Message property.</td><td></td><td></td><td></td></tr><tr><th colspan="5">Extended Properties</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property will not be validated by the platform.<br/><br/>Duplicated properties are not allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is created as property="property". For example, the nowrap property does not require a value, therefore nowrap="nowrap" is added.</td></tr></tbody></table>

## Runtime Properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Id | Identifies the widget instance at runtime (HTML 'id' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |
| List | Collection of records returned by the performed query. | | Record List | |
| LineCount | Maximum number of rows displayed in the widget as defined in the Line Count property. | Yes | Integer | |
| StartIndex | Index of the first record displayed in the widget as defined in the Start Index property. | Yes | Integer | |
