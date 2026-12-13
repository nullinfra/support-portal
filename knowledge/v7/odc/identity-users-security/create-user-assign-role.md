---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_api_use_cases/user_and_access_management/create_a_user_and_assign_a_role_using_rest_apis/"}]
---

# Create a user and assign a role using REST APIs

This use case outlines the steps to programmatically create a [new user](intro--odc-user-management.md) and then assign a specific application role to that user in ODC Studio using ODC REST APIs. This is useful for automating user provisioning and access control.

## Prerequisites

Before using the APIs to create a user and assign a role, ensure that you have:

* [Generated access token](../studios-and-getting-started/get-access-token.md) with the necessary permissions.

* The name of the application role to be assigned to the user.

## Create a single user and assign a role

To create a single user and assign a role to the user using ODC REST API, follow these steps:

1. To create a new user, use:

   `POST /users`

      Pass the user’s email address. Optionally, provide the user's name, photo URL, and active status. Additionally, indicate if you want to add the user to the built-in provider in the request body.

      On successful execution of the API, a new user is created, and the API response contains the newly created **user's key (UUID)**. This key is used in the subsequent steps.

      Users created through the API have a random hidden password that is in line with our password requirements. If you create the user using the API and want the user to set a password and finish the registration process, use the reset password flow. Call [**StartResetPassword**](user.md#startresetpassword) to send the verification code email, then call [**FinishResetPassword**](user.md#finishresetpassword) with the verification code and the new password.

      For more information about our password requirements or about resetting passwords, refer to <https://success.outsystems.com/documentation/outsystems_developer_cloud/user_management/passwords/|Passwords>.

1. If you have multiple apps with similar role names, get the `assetKey` (the key of your app):

   `GET /assets`

      Filter by `nameContains` to find your app.

      On successful execution of the API, the response contains the **asset key (UUID)** of each app in the `key` field. Use the asset key that matches your app.

      For details, refer to the [Asset Repository API reference](../deployment-and-lifetime/asset-v1.md).

1. To get the application role key for a specific role, use:

   `GET /application-roles`

      And filter by `nameContains` to get the application role key for a specified role name.

      If you have multiple apps with similar role names, also filter by `assetKey` (the key of your app).

      This application role key, along with the user key, is used in the next step to grant an application role to the user.

1. To grant an application role to the user, use:

   `POST /users/{key}/application-roles/{roleKey}`

      Pass the user key and the application role key obtained from the previous steps.

    On successful execution of the API, the specified application role is assigned to the newly created user, and the user's access permissions now include those granted by the assigned role.

## Related resources

* [User and Access Management API reference](../deployment-and-lifetime/identity-v1.md)

* [User management in ODC](intro--odc-user-management.md)
