---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/warnings/no_error_handling_warning/"}]
---

# No Error Handling Warning

## Errors are not being handled in the web flow. Add error handlers or select a theme with error handling

**Cause**

The web flow does not have error handlers, and the Theme does not have a web flow for error handling.

**Recommended action**

Change the web flow to implement [error handlers](../studios-and-getting-started/class-exception-handler.md), or change the [error handling](handling-mechanism.md) Flow property of the [Theme](../screens-blocks-and-events/themes.md) to use a web flow that already implements error handling.
