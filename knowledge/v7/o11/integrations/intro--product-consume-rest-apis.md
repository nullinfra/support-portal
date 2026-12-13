---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/integration_with_external_systems/rest/consume_rest_apis/"}]
---

# Consume REST APIs

When you want to retrieve or manipulate data from another system that offers REST APIs, you can use those APIs in your app.

Start by looking into the documentation of the REST API you want to use and understand how it works. You will need to gather the following information:

* Base URL
* Security/Authentication requirements
* Methods definition (HTTP Method, URL Path, response format)

If you want to consume a REST API exposed by your ODC tenant, see [Logic interoperability](https://www.outsystems.com/tk/redirect?g=1edc897d-d7ca-494f-9379-d8ce57467cc9) for further details.

Check how you can [Consume one or more REST API Methods](consume-a-rest-api.md) in Service Studio.

If you want to **expose** an OutSystems REST API, check [Expose REST APIs](intro--product-expose-rest-apis.md).

## REST API authentication

Every REST API you consume has its own security and authentication process, which implies you must create an account, register for an API key, or use tokens. To consume a REST API in OutSystems you must understand and follow the provider's security model.

OutSystems has built-in support for REST APIs with:

* [Basic authentication](rest-basic-authentication.md)
* [OAuth 2.0 client credentials flow](../identity-users-security/rest-oauth2-authorization.md)

You can use the REST customization capabilities to add support for other authentication methods:

* For **token-based authentication**, you can use [OAuth 2.0 client credentials flow](../identity-users-security/rest-oauth2-authorization.md). Another method is adding the authorization info to the header with [OnBeforeRequest callback in Simple Customizations](simple-customizations.md). For a high-level development pattern for JWT-based APIs, refer to [Token-based authentication for consumed REST APIs](../identity-users-security/token-based-auth-consume-dev-pattern.md).

* For **client certificate authentication**, use the OnBeforeRequestAdvanced callback, together with .NET code in an extension, to customize the outgoing requests. For detailed information about a possible implementation, refer to [HTTPS Consumer](https://www.outsystems.com/forge/component-overview/3591/https-consumer) component provided by the OutSystems Community. For more information about implementing advanced use cases, refer to [Advanced Customizations](advanced-customizations.md).

* For **other authentication methods**, check the [Advanced Customizations](advanced-customizations.md) topic on how you can use the [REST Extensibility API](rest-extensibility-api.md) to implement advanced REST use cases.
