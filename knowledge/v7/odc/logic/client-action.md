---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/outsystems_language_and_elements/logic_actions/client_action/"}]
---

# Client Action

Action that runs logic on the client side.

## Exposed Client Action

A Client action cannot be exposed when:

* Is defined in an App.
* When in a Library it has a parameter that is defined using an Static Entity that is not exposed.

## Properties

| Name | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- |
| Name | Identifies an element in the scope where it is defined, like a screen or action. | Yes | | |
| Description | Text that documents the element. | | | Useful for documentation purpose.; The maximum size of this property is 2000 characters. |
| Public | When in a Library, set to Yes to allow the server action to be added as dependency by other libraries or apps. | Yes | No | |
| Function | Set to Yes to define the action as a function. Functions must return a value and can be used in expressions. | Yes | No | This property is only available in global scope actions. Client actions set as functions can only be used in client action expressions. |
| Icon | Picture to be displayed to help identify this element. | Yes | | The recommended dimensions for the icon are 32 × 32 pixels. |
| Original Name | Name of the element as defined in the library which implements it (producer). This property is read-only. | Yes | | This property is only visible for referenced elements. |
