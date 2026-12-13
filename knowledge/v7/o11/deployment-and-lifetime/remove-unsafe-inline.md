---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/support/troubleshooting/application_lifecycle/removing_unsafe_inline/"}]
---

# Removing unsafe-inline

Applies to Reactive web apps only

The following are the breaking changes that may occur when you disable the **Enforce Unsafe Inline Reactive** setting in Factory Configuration.

## Browser's console error

``Refused to execute inline script because it violates the following Content Security Policy directive: "script-src 'self'".`

Browser errors include a stack that allows you to track the source of the error.

## Service Center error logs

``Content Security Policy blocked 'inline'.``

### Example

This is an example of a JavaScript file (resource loaded when opening the App) that can't be found.

This scenario may have a small or critical impact on the app, depending on the resource that is not loaded and executed.

If you can’t resolve the error, open a support case with the OutSystems Support team. You’ll need the following information:

* Service Center Error Logs (that occur when the error is observed). If the issue is related to a missing resource, no errors will appear in the Service Center, reflecting this specific scenario.
* OutSystems Solution that contains all dependencies in order to replicate the issue
* Exact steps to reproduce the Error
* The HAR file, from a timeframe reproducing the error.
* The running folder of the affected app.
