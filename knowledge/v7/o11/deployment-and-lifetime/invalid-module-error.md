---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/errors/invalid_module_error/"}]
---

# Invalid Module Error

The `Invalid module` error is issued in the following situation:

* `Multi-tenant modules cannot be used as User Providers`

    The module is multi-tenant and cannot be a provider of end users to other modules.

    You must set the module to single-tenant or have another module that provides end users.
