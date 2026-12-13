---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/managing_outsystems_platform_and_application_lifecycle/manage_it_users/it_users_integration_with_external_idp_via_openid_connect/generic_external_identity_provider_supporting_oidc/"}]
---

# Generic external identity provider supporting OIDC

This article describes the generic configuration points to integrate with other identity providers.

The external IdP must implement the [OpenID Connect Discovery](https://openid.net/specs/openid-connect-discovery-1_0.html). This enables the retrieval of configuration information from a well-known location as a JSON document (also known as a well-known URI).

The external IdP must support the following scopes:

* email
* openid
* profile

You must configure the authorization and refresh tokens in the external IdP. By default, the **prefered_username** claim matches the **username** field of the user configured in LifeTime.

The redirect URIs configuration is split into Web Applications (Consoles) and Native Application (Development Tools), but depending on the external provider, the redirects configuration can be configured together, like on Microsoft Entra, or separately, like on Okta.

## Integrating with OutSystems consoles

To integrate with OutSystems Consoles, follow these steps:

1. **Sign-in redirect URIs**:

    * In the external IdP, for each of the environments on your infrastructure (including Lifetime), add a new URI for the Service Center login page :

        * ``https://<YOUR_ENV>/ServiceCenter/CentralizedLogin_AuthCodeFlow_TokenPart.aspx``

1. **Sign-out redirect URIs**:

    * In the external IdP, for each of the environments on your infrastructure (including Lifetime), add a new URI for the Service Center logout page:

        * ``https://<YOUR_ENV>/ServiceCenter/CentralizedLogout_CallbackEndpoint.aspx``

## Integrating with OutSystems development tools

To integrate OutSystems Development Tools, follow these steps:

1. **Sign-in redirect URIs**:

    * ``servicestudio://auth``

    * ``integrationstudio://auth``

    * ``servicestudiox11://auth``

    * ``https://experiencebuilder.outsystems.com/Authentication/OIDC_Callback``

    * ``https://workflowbuilder.outsystems.com/Authentication/OIDC_Callback``

    * ``https://integrationbuilder.outsystems.com/Authentication/OIDC_Callback``

    * ``https://codequality.outsystems.com/Authentication/OIDC_Callback``

    * For each OutSystems environment in your infrastructure (excluding LifeTime), add an Integration Manager’s URI:
        * ``https://<YOUR_ENV>/OSIntegrationManager/OIDC_Callback``

1. **Sign-out redirect URIs**:

    * ``servicestudio://auth``

    * ``integrationstudio://auth``

    * ``servicestudiox11://auth``

    * ``https://www.outsystems.com``
