---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/traditional_web/web_interfaces/navigating_in_the_application/web_block/"}]
---

# Web Block

Applies only to Traditional Web Apps.

Reusable screen part that can implement its own logic.

## Exposed Web Block

A Web Block cannot be exposed when:

* It has a parameter that is defined using an Entity/Structure that is not exposed.
* It has a parameter that is defined using an Entity/Structure that is reused from another module.
* It contains a Link widget, Button widget, or a consumed Web Screen with arguments of Binary Data, Record, or List data types.

In case the execution of the Producer and Consumer modules are under different User Providers, the modules have different sessions. In this case, variables associated to the session can hold different values between modules.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Description</td><td>Text that documents the element.</td><td></td><td></td><td>Useful for documentation purpose.<br/>The maximum size of this property is 2000 characters.</td></tr><tr><td>Public</td><td>Set to Yes to allow the element to be added as dependency by other modules.</td><td>Yes</td><td>No</td><td></td></tr><tr><td>Icon</td><td>Picture to be displayed to help identify this element.</td><td>Yes</td><td></td><td></td></tr><tr><td>Original Name</td><td>Name of the element as defined in the module which implements it (producer module). This property is read-only.</td><td>Yes</td><td></td><td>This property is only visible for referenced elements.</td></tr><tr><th colspan="5">Advanced</th></tr><tr><td>Cache in Minutes</td><td>Maximum time content or results are stored in memory. When undefined, nothing is cached.</td><td></td><td></td><td></td></tr><tr><td>Style Sheet</td><td>Style sheet associated with this element.</td><td></td><td></td><td>Click on "..." to edit the property value.</td></tr><tr><td>JavaScript</td><td>JavaScript associated with this element.</td><td></td><td></td><td>Click on "..." to edit the property value.</td></tr></tbody></table>

## Runtime Properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| RuntimeId | The identifier of the Web Block instance at runtime. | Yes | Text | |
