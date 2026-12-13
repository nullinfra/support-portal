---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/warnings/missing_user_provider_warning/"}]
---

# Missing User Provider Warning

## Could not find the &lt;provider> User Provider module in this server. Application runtime errors might occur

**Cause**

Your module has a User Provider module that does not exist in the Platform Server you are publishing to.

**Recommended action**

Do one of the following:

* Check with the Platform Server administrator or with the User Provider's owner to determine what the cause might be for this situation.
* Change the User Provider [module](../architecture-and-quality/class-module.md) property of your module.
