---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/outsystems_language_and_elements/logic_actions/server_action/"}]
---

# Server Action

Action that runs logic on the server side.

## Exposed Server action

A Server action cannot be exposed when:

* Is defined in an App.
* When in a Library it has a parameter that is defined using an Static Entity that is not exposed.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen or action.</td><td>Yes</td><td></td><td></td></tr><tr><td>Description</td><td>Text that documents the element.</td><td></td><td></td><td>Useful for documentation purpose.<br/>The maximum size of this property is 2000 characters.</td></tr><tr><td>Public</td><td>When in a Library, set to Yes to allow the server action to be added as dependency by other libraries or apps.</td><td>Yes</td><td>No</td><td></td></tr><tr><td>Function</td><td>Set to Yes to define the action as a function. Functions must return a value and can be used in expressions.</td><td>Yes</td><td>No</td><td>This property is only available in global scope actions. Server actions set as functions can only be used in server side expressions</td></tr><tr><td>Icon</td><td>Picture to be displayed to help identify this element.</td><td>Yes</td><td></td><td>The recommended dimensions for the icon are 32 × 32 pixels.</td></tr><tr><td>Original Name</td><td>Name of the element as defined in the library which implements it (producer). This property is read-only.</td><td>Yes</td><td></td><td>This property is only visible for referenced elements.</td></tr><tr><th colspan="5">Advanced</th></tr><tr><td>Cache in Minutes</td><td>Maximum time content or results are stored in memory. When undefined, nothing is cached.</td><td></td><td></td><td></td></tr></tbody></table>
