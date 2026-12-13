---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_api_use_cases/user_and_access_management/"}]
---

# User and access management

ODC provides a set of user and access management APIs that allow you to programmatically create, view, and manage users and their permissions at runtime. For detailed information on individual endpoints of these APIs, refer to [User and access management API](../deployment-and-lifetime/identity-v1.md). You can use these APIs to do the following:

* [Create a single user and assign a role to the user](../identity-users-security/create-user-assign-role.md)

You can also use these APIs to manage the lifecycle, membership, and asset ownership of teams. To manage teams, the API client needs the **User and access management > Manage teams** permission.

OutSystems recommends that you consume all the user and access management APIs in a separate library and create individual server actions that invoke the corresponding REST API. This allows you to reuse the APIs across different ODC apps. For detailed information about how to consume REST APIs, refer to [Consume one or more REST API methods](../integrations/consume-a-rest-api.md).

To explore a sample user and access management ODC library, refer to the User Management Connector in the [User Management Forge component](https://www.outsystems.com/forge/component-overview/21016/users-management-odc).

## Related resources

* [User management in ODC](../identity-users-security/intro--odc-user-management.md)
