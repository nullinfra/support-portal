---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/warnings/javascript_injection_warning/"}]
---

# JavaScript Injection Warning

Message
: `Ensure the expression is protected by using EncodeJavaScript(), or VerifyJavascriptLiteral() from the Sanitization extension, to avoid security flaws.`

Cause
: The expression mentioned in the warning has a value that comes from the end user input and that is susceptible to contain malicious content.

Recommendation
: Use the **EncodeJavascript()** built-in function to replace all JavaScript reserved characters by their escaped counterpart.
