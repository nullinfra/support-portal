---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/user_management/grant_and_revoke_user_roles/"}]
---

# Grant and revoke user roles

This article explains how to grant and revoke user roles in OutSystems Developer Cloud (ODC). Assigning and revoking roles helps you manage the [authorization](intro--odc-user-management.md#authorization) for both members (IT-users) and end-users, ensuring they have the appropriate level of access to your organization's resources and applications.

To manage roles programmatically, refer to [User and access management API](../deployment-and-lifetime/identity-v1.md) and [ODC REST APIs](../deployment-and-lifetime/overview.md).

## Prerequisites

Before you can grant or revoke user roles, make sure you meet the following conditions:

* **Users must be registered:** Users must already be created in your ODC organization (tenant) before you can grant or revoke roles. For instructions on creating users and assigning roles during creation, refer to [Create, activate, deactivate, and delete users](create-deactivate-and-delete-users.md).
* **Required permissions:** To manage roles, you need the appropriate permissions. For details, refer to [Roles and permissions for members (IT-Users)](roles--odc-user-management.md).
* **Roles must be created**:

    * For more details on how to create custom roles for members (IT-users), refer to [Roles and permissions for IT Users](roles--odc-user-management.md).

    * For more details on how to create end-user roles, refer to [Secure your app with end-user roles](secure-app-with-roles.md).

## Grant or revoke user roles

You can manage user roles for both members [(IT-users)](#grant-roles-to-members) and [end-users](#grant-roles-to-end-users) in the ODC Portal. The process varies depending on the type of user and the scope of access you want to manage.

### Grant or revoke roles for members (IT-users) {#grant-roles-to-members}

Members (IT-users) can have roles at different scopes within your organization. You can assign organization-level roles for tenant-wide access, team roles for every asset a team owns, or app-specific roles for granular permissions. In a multi-portfolio organization, you assign roles per portfolio. For more information, refer to [User management with multiple portfolios](portfolios-user-management.md).

To grant or revoke a role for a member (IT-user):

1. Go to the **ODC Portal**.

1. Go to **Management** > **Govern** > **Users**.

1. Search for the member you want to update, and then click anywhere in the user's row.

1. Go to the **Organization access** tab.

1. To grant or revoke a role at the [**Organization scope**](intro--odc-user-management.md#organization-app-stage-and-app-scope):

    1. On the **Organization scope** area, click **Edit role**.

    1. Change the role:
        * To grant a role, pick one option from the dropdown list.
        * To revoke a role, pick **No role** from the dropdown list.

    1. Click **Save**.

    You can't have more than one role for the organization scope. Consider adding a [custom role](roles--odc-user-management.md#custom-roles) with the permissions you want instead, or [adding the member to a team](manage-teams.md#add-members) to grant them access on the assets the team owns.

1. To grant or revoke roles at the **Team scope**:

    1. The **Team scope** area lists the teams the user is already a member. If the user if not assign to any team yet, click **assign teams** to add the user to teams.

        Otherwise, click **Manage roles** to change or revoke the member's role on a team.

        To add the member to another team, refer to [Add members to a team](manage-teams.md#add-members).

    1. Change the roles:
        * To change the member's role in a team, pick the new team role from the dropdown list.
        * To revoke the member's role in a team, pick **No role** from the dropdown list. By revoking the member's role in a team, you remove that member from the team.

    1. Click **Save**.

1. To grant or revoke roles at the [**Assets scope**](intro--odc-user-management.md#organization-app-stage-and-app-scope):
    1. On the **Assets scope** area, click **Manage roles**.

    1. Change the roles:
        * To grant a role, pick the role you want for each asset from the dropdown list. You can use the **Search assets** box to find the asset, or filter by **Portfolio**, if your organization uses [multiple portfolios](../architecture-and-quality/portfolios-overview.md).
        * To revoke a role, pick **No role** for the relevant asset from the dropdown list.

    1. Click **Save**.

The user immediately receives or loses the permissions associated with the chosen roles.

If you remove all roles from a user, the user may lose access to the ODC Portal, Studio, or assets, depending on your configuration.

### Grant or revoke roles for end-users {#grant-roles-to-end-users}

End-users can have roles that control their access to specific applications and stages. These roles determine what features and data end-users can access within your applications.

To grant or revoke a role for an end-user:

1. Go to the **ODC Portal**.

1. Go to **Management** > **Govern** > **Users**.

1. Search for the end-user you want to update, and then click anywhere in the user's row.

1. Go to the **End-user access** tab, and then click **Manage roles**.

1. In the **Manage roles** dialog, search for the app by name. To show one stage only, select it in the **Stage** dropdown.

1. Select or clear the checkbox for each role and stage (**Development**, **QA**, or **Production**) that you want to assign to or revoke from the user. The **Pending changes** tab lists your changes before you save them.

    For more information on how to create end-user roles, refer to [Secure your app with end-user roles](secure-app-with-roles.md#create-end-user-roles).

1. Click **Save**.

The end-user immediately receives or loses the roles you assign or remove. If your applications already use these roles to control access or behavior, the changes take effect right away, and the end-user's access or experience updates accordingly.

If you remove all roles from an end-user, the user may lose access to the associated apps.

## Related resources

* [Teams and asset ownership](teams.md)
* [Create and manage teams](manage-teams.md)
* [Best practices for user governance](best-practices-user-management.md)
* [Managing members (IT-users)](intro--odc-it-users.md)
* [Managing end-users](intro--odc-end-users.md)
* [Password management in ODC](passwords.md)
* [User management](intro--odc-user-management.md)
