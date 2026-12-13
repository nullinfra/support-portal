---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/managing_outsystems_platform_and_apps/single_sign_on/"}]
---

# Single sign-on

Single sign-on (SSO) is an authentication method that lets you give your users access to multiple applications or services with a single set of login credentials. Developers use the OutSystems Developer Cloud (ODC) Portal to connect to an Identity Provider (IdP) and use ODC Studio to set their apps up for SSO.

SSO simplifies the login process for your users and provides a seamless experience because your users don't have to remember multiple login credentials. When using SSO, users must accept cookies during the login process.

In an SSO system, users authenticate once, then they can access every application that uses the same identity provider. ODC shares the authentication information between apps when the apps use the same provider. In ODC, you can have one or more identity providers available in your apps. You can use the ODC built-in identity provider or a supported external provider.

Implementing SSO provides you with the following benefits:

* **Increased Security** because you reduce the number of passwords users need, making it easier to enforce security policies across all applications.
* **Improved User Experience** because users can access multiple applications with a single set of credentials.
* **Reduced Administrative Overhead** because Admins no longer need to manage multiple sets of login credentials for each application.
* **Simplified Compliance** by providing a centralized view of user access and authentication across multiple applications; organizations can ensure they meet regulatory requirements and industry standards.

## Add the social login button to the login screen

ODC provides a login flow with the app template. Part of that flow is the screen to enter the credentials, and it's where you can add the social login button. The login process runs on the client side (the DoLogin action), so that no email and password go through any of the OutSystems servers.

Before adding the social login button you must [configure an external identity provider](intro--odc-external-idps.md).

To add the social login button in the app, do the following in ODC Studio:

1. From the **Interface** tab, go to **UI Flows** > **Common** and double-click **Login**. The login screen opens for editing.
1. On the **Interface** tab, go to **OutSystems UI** > **Utilities**, and drag **ProviderLoginButton** to the login screen.
1. On the properties for the **ProviderLoginButton**, select the provider from the **IdentityProvider** list.
