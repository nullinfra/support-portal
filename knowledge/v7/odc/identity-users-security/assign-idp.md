---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/user_management/configuring_authentication_with_external_identity_providers/assign_an_external_identity_provider/"}]
---

# Assign an external identity provider

After you add an external identity provider (IdP), assign it to one or more [scopes](intro--odc-external-idps.md#scopes-for-assigning-idps) so users can authenticate with it.

## Prerequisites

Before you begin, ensure the following:

* The IdP configuration exists (refer to [Add an external IdP](intro--odc-external-idps.md#add-an-external-idp)).
* You must have the [**Manage authentication**](roles--odc-user-management.md#permissions-registry) permission.

## Assign an IdP to your organization or to a stage

In a multi-portfolio organization, assign IdPs to stages in the portfolio or portfolios you want to assign the IdP to. For more information, refer to [Identity provider management with multiple portfolios](portfolios-identity-providers.md).

To assign an existing external IdP, follow these steps:

1. In the ODC Portal go to **Management** > **Govern** > **Identity providers**.

1. Click on the provider card you want to assign.

1. Check the summary in the **Configurations** tab. The available button depends on the provider type and current assignment status:

    * For SAML 2.0, click **Assign**.

    * Otherwise, click **Manage assignments**.

1. Check the boxes for the scopes where you want to assign the provider, and then click **Next**.

    For scope behavior and options, refer to [Scopes for assigning IdPs](intro--odc-external-idps.md#scopes-for-assigning-idps).

    When you switch the IdP for your organization or apps, all signed-in users are logged out within approximately 5 minutes (during their next refresh token cycle) and must log in again.

    For providers that use a client secret, changes can take up to 1 hour to take effect due to caching. During this time, ODC continues to use the old client secret. Keep the old client secret configured in your external IdP for at least 1 hour to prevent downtime.

1. Read the confirmation pop-up and then do one of the following:

    * Click **Confirm changes** to proceed.

    * Click **Cancel** to exit.

    Once ODC applies the provider successfully, a notification displays.

When you assign a provider for the organization's use, you don't need to do anything else. The option to log in with the provider becomes immediately available for users on the ODC Portal and ODC Studio login screens.

## Next steps

Choose your next step depending on your use case:

* For end-users: [Use an IdP in your apps](intro--odc-external-idps.md#use-an-idp-in-your-apps)

* Optional: [Add an end-user group mapping](end-user-group-mapping.md)

## Related resources

* [Manage identity providers](manage-external-idps.md): Replace, unassign, edit, or delete external IdPs and remove the built-in identity provider assignment
* [Identity claims, email verification, and profile matching logic](identity-claims-email-verification.md)
* [Configuring authentication with external identity providers](intro--odc-external-idps.md)
* Set up redirect URIs
