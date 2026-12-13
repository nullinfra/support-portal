---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/application_logic/expressions/edit_expressions/"}]
---

# Edit expressions

Edit expressions with the expression editor in ODC Studio. Launch the expression editor by double-clicking one of the following:

* Expression widget
* Property fields
* Errors and warnings in the TrueChange pane

The following are the parts of the expression editor, with notes on how you can use them.

Expression field
: Edit your expressions in the expression field (1). Use **Ctrl+Space** to autocomplete a word or show a list of suggestions to use in the expression.

Toolbar
: The buttons in the toolbar (2) are the operators developers use most often. Click the button to insert the element in the expression field.

Scope pane
: The scope pane (3) shows the elements you can use in the expression, such as variables, built-in functions, and scripts. The availability of local elements depends on where in the app you're editing the expression. Note that only actions that you set as functions show in the scope pane.

Description pane
: You can read the details about an element in the description pane (4). If a function has documentation, the documentation shows in the description pane.

Status
: The expression status (5) tells you if the expression you're editing is valid or not.

## Validate an expression

The platform guarantees that the model is valid, and you decide whether the expression returns the value you need. Check the following in the expression editor. The checks are examples, not a complete list.

* The status (5) shows that the expression is valid.
* The variables and functions come from the scope pane (3), so they are available where you edit the expression.
* A function that comes from an action is an action that you set as a function, because only those actions show in the scope pane.
* The description pane (4) shows the documentation of a function, so you can confirm what the function returns.

## Notes

The following are notes about expression and the expression widget, and the concepts that are closely related to the expression editor.

### Expression, operands, operators

An expression is what you edit in the expression editor. An expression consists of operands and operators. Check out the following topics for more information:

* [Introduction to expressions](expressions.md)
* [Operands](operands.md)
* [Operators](operators.md)

### Expression widget

To quickly display the result of an expression, use the Expression widget.

## Related resources

The following resource describes what the platform guarantees and what you check in a Mentor Studio proposal.

* For what the platform guarantees and what you validate, refer to [Platform guarantees and AI interpretation](../ai-and-mentor/odc-ai-and-platform.md).
