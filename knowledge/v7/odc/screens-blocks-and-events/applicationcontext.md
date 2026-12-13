---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/outsystems_language_and_elements/javascript_extensibility/applicationcontext/"}]
---

# ApplicationContext

Provides contextual information based on the screen that is being presented. Used to identify the screen and application that is currently running.

## Summary

|Functions|Description|
|---|---|
|[getCurrentContext](#getcurrentcontext)|Gets the current context based on the screen being presented.|

## Functions

### getCurrentContext

**getCurrentContext(): object**

Gets the current context based on the screen being presented.

Example:

```javascript
var context = $public.ApplicationContext.getCurrentContext();

// Example of the returned object:
// {
//     "applicationKey": "7926523f-0206-4f9e-8203-c8f009c12f2a",
//     "applicationName": "EmployeeApp",
//     "screenKey": "9584046a-827a-4035-aedc-23dfe4bf10b5",
//     "screenName": "MainFlow.HomeScreen",
//     "isReady": true
// }
```

Returns: object

Returns an object with the following attributes:

* `applicationKey`: string
A UUID that uniquely identifies your application.
* `applicationName`: string
The name of your application.
* `screenKey`: string
A UUID that uniquely identifies the screen that was visible when `getCurrentContext` was called.
* `screenName`: string
The name of the screen that was visible when `getCurrentContext` was called.
* `isReady`: boolean
`true` if the application is ready, `false` otherwise
