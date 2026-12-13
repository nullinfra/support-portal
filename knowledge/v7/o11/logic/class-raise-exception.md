---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/logic/implementing_logic/logic_tools/raise_exception/"}]
---

# Raise Exception

Use Raise Exception to throw an exception and stop the currently running action flow. Set the **Exception** property to the exception you want to raise. You can select an existing exception or create a new User Exception.

When raising a User Exception, you must define the message to send as part of the exception in the **Message** property. The message is useful for logging purposes and eventually to display in the UI, informing the end user of the exception that occurred.

Make sure that an exception message doesn't contain internal information before displaying it to end users.

The Raise Exception element ends an action flow. Therefore, it's not possible to include any elements in the flow after it. The execution continues from the [Exception Handler](../studios-and-getting-started/class-exception-handler.md) that handles the exception raised by the Raise Exception element.

When you raise an exception, OutSystems follows an algorithm to determine what's the Exception Handler that it should execute. Check [Exception Handling Mechanism](handling-mechanism.md) to learn more about the chain of Exception Handlers that the platform looks for and executes when you raise an exception.

## Properties

| Name | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- |
| Exception Message | Text literal or expression with the message to display. | Yes | | |
| Exception | Type of exception to raise. | Yes | | |
