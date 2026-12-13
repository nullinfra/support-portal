---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/designing_screens/table/"}]
---

# Table

Use the Table Widget to display data in cells distributed in rows and columns. The tables created with Table Widget support automatic pagination, sorting, and dragging Attributes to add columns.

This widget is available in Reactive Web Apps.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Source</td><td>Specifies a list with records to populate the widget.</td><td>Yes</td><td></td><td></td></tr><tr><td>Show Header</td><td>Set as Yes to display the header row of the table.</td><td></td><td>Yes</td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the table. Separate multiple values with spaces.</td><td></td><td>"table"</td><td></td></tr><tr><td>Style Header</td><td>Specifies one or more style classes to apply to the table header. Separate multiple values with spaces.</td><td></td><td>"table-header"</td><td></td></tr><tr><td>Style Row</td><td>Specifies one or more style classes to apply to the table row. Separate multiple values with spaces.</td><td></td><td>"table-row"</td><td></td></tr><tr><th colspan="5">Attributes</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property will not be validated by the platform.<br/><br/>Duplicated properties are not allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is created as property="property". For example, the nowrap property does not require a value, therefore nowrap="nowrap" is added.</td></tr></tbody></table>

## Events

| Name | Description | Mandatory | Observations |
| --- | --- | --- | --- |
| On Sort | Screen action to be executed to sort the table. | | |
| Transition | Transition effect applied when navigating to another screen. | | By default defined at module level. |
| Event | JavaScript or custom event to be handled. | | |
| Handler | JavaScript event handler. | | |

## Runtime properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Id | Identifies the widget instance at runtime (HTML 'id' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |

## Accessibility – WCAG 2.2 AA compliance {#accessibility}

From Platform Server 11.43.0, [enable built-in WCAG 2.2 AA compliance](intro--product-accessibility.md#enable-widgets) to ensure this widget complies with WCAG 2.2 AA accessibility standards. See the usage details below. If you customize the widget, validate your implementation to confirm it still meets accessibility requirements.

### Add an accessible caption to the table

To meet WCAG 1.3.1 (Info and Relationships), you can supply an accessible caption for the Table. When present, the widget renders it as a `<caption>` element as the first child of the `<table>`, so screen readers announce it when the user navigates onto the table.

1. In **Service Studio**, in the **Widget Tree**, select the **Table** widget.
1. In the **Properties** pane, locate **Extended Properties** and add a new entry:

    * **Name**: `table-caption`
    * **Value**: the caption text (for example, `"Employees"`)

if you keep the WCAG 2.2 configuration disabled, or the value is empty or whitespace-only, no `<caption>` element is rendered.

### Override the default `role="grid"` with native table semantics

By default, the Table widget renders with `role="grid"`. Some screen readers (NVDA, JAWS) use different navigation modes for `role="grid"` versus a native `<table>`. To restore native table semantics for WCAG 4.1.2 (Name, Role, Value), set the following extended property.

1. In **Service Studio**, in the **Widget Tree**, select the **Table** widget.
1. In the **Properties** pane, locate **Extended Properties** and add a new entry:

    * **Name**: `table-role`
    * **Value**: `table` (case-sensitive) — the widget omits the `role` attribute, exposing native `<table>` semantics.

Use `grid` (or omit the extended property) to keep the default `role="grid"`. Any other value also falls back to `grid`. This property is honored only when the WCAG 2.2 configuration is enabled, so existing apps see no behavioral change.
