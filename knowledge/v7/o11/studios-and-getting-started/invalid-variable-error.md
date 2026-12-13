---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/errors/invalid_variable_error/"}]
---

# Invalid Variable Error

The Invalid Variable Error can be issued when you use widgets, such as an Input, Text Area, Switch, Checkbox, Radio Group, Dropdown, or Button Group widget, which require a valid value to be set for the Variable property. It can also be issued when you use the Assign Tool.

Double-click on the error line in TrueChange to take you directly to the variable that is issuing the error.

## Unknown variable

**Cause**

Your module is using a variable that no longer exists.

**Recommended action**

You need to set a valid value for the [Variable](../logic/intro--product-variables.md) property.

Use the Find tool to discover where the variable is being used and use an existing variable instead. Or, double-click on the error line in TrueChange to take you directly to the property containing the error.

## Unknown variable in &lt;element>

**Cause**

Your module is using a variable that no longer exists.

For example, you added an Input, Text Area, Switch, Checkbox, Radio Group, Dropdown, or Button Group widget, and set a value for the Variable property. That value was subsequently deleted.

**Recommended action**

You need to set a valid value for the [Variable](../logic/intro--product-variables.md) property.

For example, for an [Input](../screens-blocks-and-events/servicestudio-plugin-nrwidgets-input.md), set a valid value for the Variable property.

For a [Radio Group](../screens-blocks-and-events/servicestudio-plugin-nrwidgets-radiogroup.md), [Text Area](../screens-blocks-and-events/servicestudio-plugin-nrwidgets-textarea.md), Switch, [Checkbox](../screens-blocks-and-events/servicestudio-plugin-nrwidgets-checkbox.md), Dropdown, or Button Group, set a valid value for the Variable property.

## Unknown variable in Assign

**Cause**

You added a Server Action and added logic to the flow by selecting Set variable. Then, in the Assign, you set the Value but did not set the Variable property.

**Recommended action**

You need to set a valid value for the [Variable](../logic/intro--product-variables.md) property of the [Assign](../logic/class-assign.md) in the [Server Action](../logic/class-server-action.md).

## Unknown variable in &lt;Input_widget_name> Input

**Cause**

You added an Input widget and set the Variable property to a [local variable](../logic/class-local-variable.md). The local variable was subsequently deleted.

**Recommended action**

You need to set a valid value for the [Variable](../logic/intro--product-variables.md) property of the [Input](../screens-blocks-and-events/servicestudio-plugin-nrwidgets-input.md).

## Unknown object &lt;Variable_name> in variable

**Cause**

You added a Client Action and added logic to the flow by selecting Set variable. Then, in the Assign, you set the Variable property to an [input parameter](../logic/class-input-parameter.md), [output parameter](../logic/class-output-parameter.md), [local variable](../logic/class-local-variable.md), or [client variable](../logic/class-client-variable.md). The parameter or variable was subsequently deleted.

The error is also issued if you set the Variable property of the Assign to a [Site Property](../outsystems-cloud/class-site-property.md).

**Recommended action**

You need to set a valid value for the [Variable](../logic/intro--product-variables.md) property of the [Assign](../logic/class-assign.md) in the [Client Action](../logic/class-client-action.md).
