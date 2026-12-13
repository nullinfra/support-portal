---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/managing_outsystems_platform_and_application_lifecycle/manage_it_users/it_users_integration_with_external_idp_via_openid_connect/configuring_it_users_authentication_with_external_idp_via_openid_connect/"}]
---

# Configuring IT Users Authentication with External IdP via OpenId Connect

To use the **IT Users Authentication with External IdP (OIDC)** feature in the OutSystems platform, you must configure the external IdP first, then configure it in Lifetime. The IdP must comply with the [OIDC Protocol](https://openid.net/connect/) and support the [Discovery](https://openid.net/specs/openid-connect-discovery-1_0.html#IssuerDiscovery) feature that defines how clients dynamically discover information about OpenID providers.

Step 1. Configuring External IdP.

See the following articles for configuration instructions:

* [Configuring Microsoft Azure AD authentication](external-idp-azure.md)

* [Configuring Okta authentication](external-idp-okta.md)

* [Configuring Active Directory Federation Services](external-idp-adfs.md)

* [Configuring PingFederate authentication](external-idp-pingfederate.md)

Step 2. [Configuring LifeTime authentication](external-idp-lifetime.md)
