---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/user_management/"}]
---

# User management

User management in OutSystems Developer Cloud (ODC) ensures secure and efficient access to your organization’s resources and apps. It involves managing **users**, **roles**, **permissions**, **teams**, and **groups** to control access and define what users can do within the platform.

This article introduces key concepts and points to detailed guides for managing users in ODC.

## Types of users in ODC

This diagram illustrates the distinct categories of users within ODC and their typical interactions.

ODC supports three main types of users: Members (IT-users), End-users, and API clients.

### Members (IT-users) {#members-it-users}

Members, such as administrators, developers, and architects, access the ODC Portal and ODC Studio to build, manage, and deploy apps. You can add members to teams to simplify management.

These users aren't included in your licensed end-user count, so adding members doesn't affect your licensing limits. They can also have custom roles with specific permissions and don't count for licensing.

For more information, refer to [Managing members](intro--odc-it-users.md).

### End-users {#end-users}

End-users interact with your web or mobile apps but don't access the ODC Portal or ODC Studio. They're typically external users or internal users with limited access.

You can group end-users to simplify management. Internal and external end-user capacities are [licensed separately](https://www.outsystems.com/tk/redirect?g=907b0fd3-bc46-4391-aae2-673296d795d9). For details on classifying internal and external users, refer to [Classify Users in ODC](classify-users.md).

For more information on how to manage end-users, refer to [Managing end-users](intro--odc-end-users.md).

A single user in ODC can act as both a member and an end-user, depending on their assigned roles.

### API clients

API clients are non-human users that interact with ODC programmatically.

For more information, refer to [ODC REST APIs](../deployment-and-lifetime/overview.md), [About the API client](about-api-client.md), and Getting started with APIs.

## Authentication and authorization in ODC {#authentication-and-authorization-in-odc}

Authentication and authorization in ODC ensure secure access to resources by verifying user identities and defining what actions they can perform within the platform.

### Authentication {#authentication}

Authentication verifies a user’s identity before granting access. ODC supports the following mechanisms:

* **Built-in authentication**: ODC’s native authentication system.

    Built-in authentication provides a simple and secure way to manage user access without relying on external identity providers.

    ODC supports built-in authentication through Identity Service, the built-in identity provider (IdP). You can choose whether users authenticate through the built-in IdP for the organization or stage scope. To remove built-in authentication for a scope, remove the built-in IdP assignment in the ODC Portal under **Management** > **Govern** > **Identity providers**. IdP assignments apply to the organization or stage scope, not individual apps.

    Test your external IdP setup before you remove the built-in IdP assignment to avoid lockouts. For more information, refer to [Avoid lockout scenarios](manage-external-idps.md#lockout).

    With built-in authentication:

    * Members can securely access the ODC Portal and ODC Studio, for managing apps and resources.

    * End-users can securely access the apps you create in ODC Studio.

    * Users can register themselves to access your app without human intervention using a self-registration flow. This flow supports email-based verification codes to validate users. For more information, refer to [Self-registration flow](intro--odc-self-registration.md).

    * You can manually register users, providing greater control over who can access your apps and resources.

    * You can enforce password policies, such as complexity, to enhance security.

    * ODC manages user sessions with a default timeout of 12 hours. You can [configure session duration and idle timeout](configure-user-session.md) per stage to meet your security requirements.

    In self-hosted tenants, the built-in IdP is only available for IT-user sign-in to the ODC Portal and ODC Studio. End-user authentication requires an external IdP for every stage.

* **External Identity Providers (IdPs)**: Use third-party IdPs for authentication. In self-hosted tenants, an external IdP is mandatory for end-user authentication in every stage, including the Development stage. For details, refer to [Identity providers in self-hosted tenants](intro--odc-external-idps.md#idp-self-hosted).

    For more information, refer to:

    * [Assign and configure an IdP](intro--odc-external-idps.md).

    * [Use external identity providers in an app](apps.md).

### Authorization {#authorization}

Authorization determines what a user can do after authentication. It's managed through:

* **Roles**: Define a user’s responsibilities and access level. For example:

    * A **Developer** role includes permissions to create apps.

    * A **Viewer** role might only allow viewing app data.

    For more details on roles for IT-users, refer to [Roles and permissions for IT Users](roles--odc-user-management.md).

    For more details on roles for end-users, refer to [Secure your app with end-user roles](secure-app-with-roles.md).

* **Permissions**: Granular controls assigned to roles to limit access to specific tasks or resources. You can apply permissions at different levels. For more information, refer to the [Organization, stage, asset, and team scope](#organization-app-stage-and-app-scope) section.

* **Teams (available only for members)**: Collections of members that own a set of assets. Teams simplify managing access to those assets.

    For example, you can create a team for the mobile development team and add the apps and libraries it owns.

    For more information, refer to [Teams and asset ownership](teams.md).

* **Groups (available only for end-users)**: Collections of end-users with shared roles and permissions. Groups simplify managing access to apps.

    For example, you can create a group for the marketing team and assign it specific roles and app access.

    For more information, refer to [Manage end-user groups](groups.md).

## Organization, stage, asset, and team scope {#organization-app-stage-and-app-scope}

ODC organizes access into the following scopes:

* **Organization scope**: Access to the ODC Portal and ODC Studio for managing the platform and all applications across the organization.

* **Stage scope**: Access to all apps within a specific stage. For example: development, QA, and production.

* **Asset scope**: Access to a specific asset, such as an app, a library, or an agentic app.

* **Team scope**: Access to every asset a team owns.

These scopes define the level at which you can assign [roles](#authorization) and permissions to users, and configure [end-user groups](groups.md) and Identity Providers (IdPs). While roles are assigned at the organization, team, or asset level, stage scope is mainly relevant when assigning permissions while creating [custom roles](roles--odc-user-management.md) and when managing IdPs.

In a multi-portfolio organization, some permissions become portfolio-scoped, adding a level between organization and stage. For more information, refer to [User management with multiple portfolios](portfolios-user-management.md).

Understanding these scopes helps you control what resources users can access and what actions they can perform, ensuring secure and efficient management.

## Related resources

* [Best practices for user management](best-practices-user-management.md)
* [Managing authorization and authentication for end-users](intro--odc-end-users.md)
* [Managing authorization and authentication for members (IT-users)](intro--odc-it-users.md)
* [Create, activate, deactivate, and delete users](create-deactivate-and-delete-users.md)
* [Grant and revoke user roles](grant-and-revoke-user-roles.md)
* [Create and manage teams](manage-teams.md)
* [Basic User Management in ODC](https://learn.outsystems.com/training/journeys/user-management-odc-881) online course
* [Role-Based Security](https://learn.outsystems.com/training/journeys/role-based-security-575) online course
* [Basic Governance for End-Users](https://learn.outsystems.com/training/journeys/basic-governance-for-end-users-2693) online course
* [OWASP Web Security](https://learn.outsystems.com/training/journeys/introduction-to-web-security-3324) online course
