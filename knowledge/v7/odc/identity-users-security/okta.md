---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/user_management/configuring_authentication_with_external_identity_providers/add_okta_for_use_as_an_external_identity_provider/"}]
---

# Add Okta for use as an external identity provider

This page is provided as a reference. For the latest instructions about adding Okta as an external IdP, refer to the official [Okta documentation](https://help.okta.com/en-us/content/index.htm?cshid=csh-index).

## Prerequisites

* Review the [System considerations](intro--odc-external-idps.md#system-considerations) for external identity providers.

* You must have the [**Manage authentication**](roles--odc-user-management.md#permissions-registry) permission.

* Your identity provider's endpoints (Discovery, JWKS, token, and userinfo) must be reachable by ODC. ODC validates tokens by retrieving signing keys from the JWKS endpoint. Either expose these endpoints publicly, or restrict access by allowlisting the ODC identity egress IP addresses in your firewall. For the list of IPs, refer to [Allowlisting ODC public IP addresses](../outsystems-cloud/odc-public-ips.md#authentication-external-idp). For background on the network requirements and the protocol-based security model, refer to [Network considerations](intro--odc-external-idps.md#network-considerations).

## Configure Okta

In a multi-portfolio organization, you add an Okta provider once at the organization level and then assign it to stages in one or more portfolios. For more information about portfolio-scoped IdP assignment, refer to [Identity provider management with multiple portfolios](portfolios-identity-providers.md).

ODC admins can configure Okta as an external IdP by going to the ODC Portal and selecting the **Identity providers** tab.

To open the **New provider** configuration screen, click the **Add Provider** > **OpenID Connect** button. Now follow these steps:

1. Enter a name for the new provider in the **Provider name** field. This can be any name less than 255 characters and can't include symbols or non-alphanumeric characters.

1. Login to the [**Okta Portal**](https://login.okta.com/). In the **Admin Console**, go to the **Applications > Applications** screen and click **Create App Integration** to create a new app.

1. In the **Create a new app integration** wizard, select **OIDC - OpenID Connect** under Sign-in method and **Web Application** under **Application type**. Click **Next**.

1. Add a name for your app and select **Skip group assignment for now** in the assignments section. Click **Save**.

1. Navigate to the **Security > API** screen and click **default** under the entry for the new application.

1. Copy the URL from the **Metadata URI** field and paste it into the **Discovery endpoint** field in ODC Portal.

1. Click **Get details** in **ODC Portal**. This retrieves the JSON of the Okta OpenID configuration and shows a preview.

1. Copy the value of the **Client ID** field from the main screen of the new app in Okta Portal and paste it into the **Client ID** field in ODC Portal. Repeat for the **Client Secret** field.

    ODC safely stores the configuration details in a secret manager.

1. Complete the configuration in the ODC Portal:
    1. Confirm **PKCE** is set to **SHA-256**.
    1. In the **Organization user email verification** section, choose one of the options for handling email verification.
    For more information about email verification methods, refer to [Email verification logic](identity-claims-email-verification.md#email-verification-logic).
    1. In the **User profile matching** section, select the attribute (fallback option) ODC uses to match external logins to ODC profiles when a subject match isn't found.
    For more information about the options and when to use each one, refer to [Profile matching for external IdPs](identity-claims-email-verification.md#profile-matching-external-idps).
    1. Confirm the fields in the **Claim Mapping** section are set to the default values: **username**, **email**, **name**, and **picture**.
    1. Click **Save**.
    The **Configuration** tab for the newly created IdP opens.

ODC tests the configuration and on success adds Okta to the list of available providers. If the test fails, a notification with the error displays.

To enable the newly added Okta provider for your organization or apps, follow the instructions in [Assign an external IdP](assign-idp.md).

## Configure the redirect URIs { #setup-redirect-urls }

To add permitted redirects for the Okta provider, follow these steps:

1. Click **Applications > Applications** in Okta Portal to navigate to the main screen of the new app.

1. Select **General settings** and click **Edit**.

1. From ODC Portal, for the Platform or each app stage you applied the Okta provider, copy the **Authentication** URL(s) and paste them as individual URIs in the **Sign-in redirect URIs** section in Okta Portal. You should copy the URL(s) for both the built-in domain and any active [custom domains](../deployment-and-lifetime/custom-domains.md).

1. Now for the Platform or each app stage you applied the Okta provider, copy the **Logout** URL(s) and then paste them as individual URIs in the **Sign-out redirect URIs** section in Okta Portal. You should copy the URL(s) for both the built-in domain and any active [custom domains](../deployment-and-lifetime/custom-domains.md).

1. Click **Save**.

## Assign the app to users

1. In **Okta Portal**, open **Applications > Applications** and select the app you created.

1. Open the **Assign Users to App** tab and click **Assign**.

1. Choose **People** or **Groups**, pick the intended users or groups, and click **Assign**.

1. Click **Done** after completing the assignments.

## Create an access policy

1. In **Okta Portal**, go to **Security > API** and open **Authorization Servers**.

1. Select **default** (or the authorization server you use) and open the **Access Policies** tab.

1. Click **Add Policy**, enter a name.

1. Set **Assign to** to **The following clients**, and select your app.

1. Click **Create Policy**.

1. For the new policy, click **Add rule**.

1. In **Grant type is**, enable **Authorization Code**.

1. In **Scopes**, allow the following scopes: `openid`, `profile`, and `email` (add any others your app requires). Click **Create rule**.

1. Ensure the new rule is enabled and appears before any more restrictive rules in the list (Okta evaluates access policy rules top-to-bottom).

## Next step

* For end-users: [Use an IdP in your apps](intro--odc-external-idps.md#use-an-idp-in-your-apps)

* Optional: [Add an end-user group mapping](end-user-group-mapping.md)

## Related resources

* [IdP and end-user group mapping](end-user-group-mapping.md)
* [Configure authentication with external identity providers](intro--odc-external-idps.md)
