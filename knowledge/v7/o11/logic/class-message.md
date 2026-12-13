---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/logic/implementing_logic/logic_tools/message/"}]
---

# Message

Applies to Mobile Apps and Reactive Web Apps only

You can provide a feedback message to the end user by using the Message logic tool within a Client Action flow.

## Using the Message logic tool

1. Drag the Message logic tool onto the Client Action flow.
1. Set the message **Label**, **Message**, and **Type** properties.

    In this example, we enter ``Invalid password`` in the **Message** property (the message displayed to the user) and select **Error** as the message type.

The available predefined message types are as follows:

* Info

* Success

* Warning

* Error

## Properties

| Name | Data Type | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- | --- |
| Label | Text | Identifies an element in the flow. | | | |
| Message | Text | Message displayed to the user. | Yes | | |
| Type | Message type identifier | Specifies the UI look and feel of the displayed message. | Yes | Info | The possible values are: Info, Success, Warning, and Error. |
