---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/errors/required_input_parameter_error/"}]
---

# Required Input Parameter Error

The `Required Input Parameter` error is issued in the following situation:

* `'<method name>' method requires a single input parameter with '<data type>' data type and the Send In property set to 'Body'. Set a single input parameter or change the method's request format.`

    You are trying to change the 'Request Format' property of a REST API method, or 'Data Type', or 'Send In' properties of an input parameter in a REST API method.

    Follow the instructions in the error message to solve it.

* `'<method name>' method requires a single input parameter with the property Send In set to 'Body'. Change or add an input parameter, or change the method's request format.`

    The REST API method has a request format that is expecting some information to be sent in the Body of the request and none of the input parameters is set to do so.

    Follow the instructions in the error message to solve it.

Double-click on the error line to take you directly to the REST API method's 'Request Format' property where the problem was detected.
