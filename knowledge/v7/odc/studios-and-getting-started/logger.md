---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/outsystems_language_and_elements/javascript_extensibility/logger/"}]
---

# Logger

Provides functions to log messages or errors in ODC Portal.

When offline, the log messages will be temporarily saved in local storage. When network connectivity is re-established, logs in local storage will be sent to ODC Portal.

## Summary

|Functions|Description|
|---|---|
|[error](#error)|Logs an error.|
|[log](#log)|Logs a message.|

## Functions

### error

**error(category: string, messageOrError: string \| Error, [error: Error]): void**

Logs an error message.

If both `messageOrError` and `error` arguments are supplied, message information (and stack information, if `messageOrError` is an Error object) will be concatenated using `\n` as separator before being logged.

Example 1:

```javascript
try {
  // do some synchronous operations
} catch(err) {
  $public.Logger.error("MyCategory", err);
}
```

Example 2 (error logging in asynchronous code):

```javascript
yourClientAsyncAction().then(function() {
  // do some operations that can throw an error
}).catch(function(err) {
  $public.Logger.error("MyCategory", err);
});
```

Parameters:

* **category**: string
A string that allows error logs to be grouped together. This is useful when you have multiple calls to `error()` in different parts of your application.
* **messageOrError**: string \| Error
Error or message to log.
* (Optional) **error**: Error
Error object.

Returns: void

### log

**log(category: string, message: string): void**

Logs an informational message.

Parameters:

* **category**: string
A string that allows logs to be grouped together. This is useful when you have multiple calls to `log()` in different parts of your application.
* **message**: string
The message to be logged.

Returns: void
