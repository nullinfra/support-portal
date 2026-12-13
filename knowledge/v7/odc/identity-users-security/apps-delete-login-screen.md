---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/user_management/configuring_authentication_with_external_identity_providers/bypass_the_built_in_login_screen_and_redirect_to_an_external_provider/"}]
---

# Bypass the built-in login screen and redirect to an external provider

For apps created with ODC Studio version 1.3.0 or later, the pre-built login screen automatically shows the Identity Providers (IdPs) assigned to the app’s stage (for example, Development). In those apps, you typically don’t need to change the login screen or flows to support external IdPs—just assign the IdPs you want to the appropriate stage in the ODC Portal.

This page is for advanced scenarios where you want to redirect users to a single external identity provider while keeping the built-in login path so you can revert easily, or for apps created before the built-in login logic was introduced.

Before you start, complete steps 1–3 (up to and including “Assign an IdP”) in [Configuring and using an external IdP](intro--odc-external-idps.md#configuring-using-idp).

## Add an alternate path to redirect to an external provider

For each app you want to modify, open it in ODC Studio and follow these steps:

1. [Modify the main user login flow](#modify-the-main-user-login-flow-idp-replaces-the-built-in-login).

1. [Modify the user info bar login flow](#modify-the-user-info-bar-login-flow-idp-replaces-the-built-in-login).

1. [Modify the user info bar logout flow](#modify-the-user-info-bar-logout-flow-idp-replaces-the-built-in-login).

### Modify the main user login flow {#modify-the-main-user-login-flow-idp-replaces-the-built-in-login}

If you choose the redirect-to-external-provider scenario, modify the main user login flow as follows. Keep the existing **Common\Login** **Destination** and add an alternate path that redirects to the external IdP. Keeping both paths makes it straightforward to revert later.

1. Create the `GetMyIdentityProvider` server action to fetch a setting with the IdP's name. This action lets you use a setting instead of hardcoding the provider name when you configure the **GetExternalLoginURL** action.

    1. In ODC Studio, create a new setting of the **Text** data type, and name it `MyIdentityProvider`.

    1. Create a new server action, name it `GetMyIdentityProvider`, and set the **Function** property to **Yes**.

        Setting it as a function lets you get the output of the action in expressions, without exposing the server action publicly in a data action. Additionally, you can set the value of `MyIdentityProvider` in the ODC Portal, without needing to republish the app. For more information, refer to [View and edit default values of the app settings](../deployment-and-lifetime/configure-app-settings.md#view-and-edit-default-values-of-the-app-settings).

        The name of the IdP is **case sensitive**. Make sure it matches the IdP's name in the Identity providers page in the ODC Portal.

    1. Add an output parameter of the **Text** data type, and name it `MyIdentityProvider`.

    1. Add an **Assign** element after the **Start** element.

    1. In the **Assign** properties, select **MyIdentityProvider** from the dropdown, and set its value to `Settings.MyIdentityProvider`.

1. Go to the **Interface** > **Elements** tab, expand **UI Flows** > **Common**, and double-click **OnException**.

1. Add a **Decision** after the **LastRequest** **Assign** element. Leave one branch connected to the existing **Common\Login** **Destination** (do not remove it). Use the other branch for the external provider redirect.

1. In the branch that redirects to the external provider, add the **GetMyIdentityProvider** server action you created after the **Decision**.

1. Add the **GetExternalLoginURL** [public element](../architecture-and-quality/use-public-elements.md) after the **GetMyIdentityProvider** server action.

1. In the **GetExternalLoginURL** properties, set the **IdentityProvider** to `GetMyIdentityProvider.MyIdentityProvider`.

1. Add a **Destination** element, select **RedirectToURL**, and set the **URL** to `GetExternalLoginURL.ExternalLoginURL`. The app redirects the user to this URL to perform the login.

### Modify the user info bar login flow {#modify-the-user-info-bar-login-flow-idp-replaces-the-built-in-login}

If you chose the redirect-to-external-provider scenario, to modify the user info bar login flow, follow these steps:

1. Create the `GetMyIdentityProvider` wrapper client action so you can use the server action output in client logic without exposing a server action to unauthenticated access.

    1. In ODC Studio, create a new client action, and name it `GetMyIdentityProvider`.

    1. Add an output parameter of the **Text** data type, and name it `MyIdentityProvider`.

    1. Add the `GetMyIdentityProvider` server action you created after the **Start** element.

    1. Add an **Assign** element before the **End** element.

    1. In the **Assign** properties, select **MyIdentityProvider** from the dropdown, and set its value to `GetMyIdentityProvider.MyIdentityProvider`.

1. Go to the **Interface** tab, then expand **UI Flows** > **Common** and double-click **UserInfo**. Click the **Login** text, hover over the **Text** button, and then click the **Link** button.

1. In the **On Click** property, select **New Client Action** from the dropdown, and name it `LogInWith_MyIdentityProvider`.

1. Add the **GetMyIdentityProvider** wrapper client action you created after the **LastRequest** element.

1. Add the **GetExternalLoginURL** [public element](../architecture-and-quality/use-public-elements.md) after the **GetMyIdentityProvider** run client action, and in its properties, set the **IdentityProvider** to `GetMyIdentityProvider.MyIdentityProvider`.

1. Drag a **Destination** element on top of the **End** element, select **RedirectToURL**, and set its **URL** property to `GetExternalLoginURL.ExternalLoginURL`.

    The app redirects the user to this URL to perform the login.

### Modify the user info bar logout flow {#modify-the-user-info-bar-logout-flow-idp-replaces-the-built-in-login}

If you chose the redirect-to-external-provider scenario, to modify the user info bar logout flow, follow these steps:

1. Go to the **Interface** tab, then expand **UI Flows** > **Common** > **UserInfo**, and double-click **ClientLogout**.

1. To delete the built-in logout action, delete the **Logout** element from the logic flow.

1. Add the **GetExternalLogoutURL** [public element](../architecture-and-quality/use-public-elements.md) after the **Start** element.

1. In the **RedirectToURL** **Destination** properties, set the **URL** to `GetExternalLogoutURL.ExternalLogoutURL`. The app redirects the user to this URL to perform the logout.

To revert to the built-in provider:

* **Main user login flow (OnException):** Remove the alternate path (the **Decision** branch that contains **GetMyIdentityProvider**, **GetExternalLoginURL**, and **RedirectToURL**). The flow again uses only the **Common\Login** destination.
* **User info bar login:** Restore the default **On Click** behavior for the **Login** link (remove or bypass the `LogInWith_MyIdentityProvider` action so the link uses the built-in login again).
* **User info bar logout (ClientLogout):** Remove the **GetExternalLogoutURL** and **RedirectToURL** elements and restore the **Logout** element so the flow performs the built-in logout again.

## Related topics

* [Modify the built-in login screen for external provider login](apps.md)
