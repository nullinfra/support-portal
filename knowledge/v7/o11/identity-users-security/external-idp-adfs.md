---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/managing_outsystems_platform_and_application_lifecycle/manage_it_users/it_users_integration_with_external_idp_via_openid_connect/configuring_active_directory_federation_services_as_external_identity_provider/"}]
---

# Configuring Active Directory Federation Services as external identity provider

To configure Active Directory Federation Services (AD FS) as an external IdP, follow these steps:

1. [Create applications in AD FS](#create-applications-in-ad-fs)
1. [Create users in Lifetime](#create-users-in-lifetime)
1. [Configure AD FS as OpenId connect provider in LifeTime](#configure-ad-fs-as-openid-connect-provider-in-lifetime)

## Prerequisites

* Connected to AD FS server
* Users exist in the server’s active directory’s user store.
* The IdP initiated sign-on is activated on the AD FS server.You can check this using the following URL: ``https://<ADFShostname>/adfs/ls/idpinitiatedsignon``

## Create applications in AD FS

To log into web tools such as LifeTime and Service Center using an external IdP, you must create a combination of [server apps](#create-a-server-app) and a Web API app in AD FS. Additionally, to log into desktop tools such as Service Studio and Integration Studio using an external IdP, you must create a combination of [native apps](#create-a-native-app) and a [Web API app](#create-a-web-api-for-the-native-app) in AD FS.

### Create a server app

1. Open **Windows Administrative Tools** > **AD FS**. Right-click **Applications Groups** and select **Add a new application group**.

1. Select **Server application accessing a Web API template** and enter a meaningful application **Name**. Click **Next**.

1. Add the Redirect URIs:

    * **Sign-in redirect URIs**:
        * For each of the environments on your infrastructure (including Lifetime), add a new URI for the Service Center login page: ``https://<YOUR_ENV>/ServiceCenter/CentralizedLogin_AuthCodeFlow_TokenPart.aspx``

    * **Sign-out redirect URIs**:
        * For each of the environments on your infrastructure (including Lifetime), add a new URI for the Service Center logout page: ``https://<YOUR_ENV>/ServiceCenter/CentralizedLogout_CallbackEndpoint.aspx``

1. Copy the **Client Identifier** (required in later steps) and click **Next**.

1. Select the **Generate a shared secret** checkbox and copy the secret for later use. Click **Next**.

1. Set the **Identifier** as the **Client Identifier** that was copied in step 4. Click **Next**.

1. Choose an access control policy and click **Next**.

1. Set **Configure Application Permissions** by allowing recommended scopes. For AD FS to work with OutSystems platform, **openid**, **email**, **profile**, and **allatclaims** scopes must be added.

1. Click **Next** and complete the setup.

    The application is created in Application Groups.

1. Add the following **Issuance Transform Rules** for the newly created application to map the outgoing claims.

    a. Right-click the app you just created and select **Properties**.

    b. Select the Web API application and click **Edit**.

    c. Select the **Issuance Transform Rules** tab and click **Add Rules**.

    d. Set the **Claim rule template** as **Send LDAP Attributes as Claims** and click **Next**.

    e. To configure a claim rule, set the **Attribute store** as **Active Directory**. Map some LDAP attributes to outgoing claims such as **E-Mail-Addresses** and **Given-Name**. Click **Finish** and apply the changes.

### Create a native app

1. To set up the native application, right-click on the newly created app and select **Properties**.

1. Select the Server application and click **Add application**.

1. Select **Native application** and click **Next**.

1. Add the following Redirect URIs for Mobile and Desktop applications:
    * ``integrationstudio://auth``
    * ``servicestudiox11://auth``
    * ``https://experiencebuilder.outsystems.com/Authentication/OIDC_Callback``
    * ``https://workflowbuilder.outsystems.com/Authentication/OIDC_Callback``
    * ``https://integrationbuilder.outsystems.com/Authentication/OIDC_Callback``
    * ``https://codequality.outsystems.com/Authentication/OIDC_Callback``
    * For each OutSystems environment in your infrastructure (excluding LifeTime), add an Integration Manager’s URI:
        * ``https://<YOUR_ENV>/OSIntegrationManager/OIDC_Callback``

1. Copy the **Client Identifier** (required in later steps), click **Next** and finish the setup.

### Create a Web API for the native app

1. Right-click on the app and select **Properties**.

    Three applications are displayed. A native application, a server application, and a Web API application.

1. Click **Add application** to add a new Web API to map the native application and click **Next**.

1. Set the **Identifier** as the native **Client Identifier** that was copied in step 5 of [Create a native app](#create-a-native-app). Click **Next**.

    Repeat step 7 to step 10 of the [Create a server app](#create-a-server-app) for this newly created Web API application.

The AD FS setup is now complete.

**Note**: The following is an example of a well-known URL of the AD FS server:

 ``https://<ADFShostname>/adfs/.well-known/openid-configuration``.

You can find your AD FS server endpoints by going to **Windows Administrative Tools** > **AD FS Management**> **Service > Endpoints**.

## Create users in LifeTime

1. Login to LifeTime and navigate to **User Management** > **Users** and click **New User**.

1. Complete the user creation form.

    The **Username** must be as per the claim rule set in AD FS, for example, email.

## Configure AD FS as OpenId connect provider in LifeTime

Follow the steps mentioned [here](external-idp-lifetime.md).
