---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/user_management/add_and_delete_end_users/"}]
---

# Add and Delete End Users

In the Users application, click the **Users** tab to view the list of all the end users currently active in your environment.

## Create a new end user { #create }

If you use an external authentication method (for example, Active Directory or SAML 2.0) to authenticate end users, you don't need to create the users manually. Instead, they're created automatically in the OutSystems database on the first login.

Check [End Users Authentication](intro--product-end-user-authentication.md) for more information on external authentication methods.

Before you can add users, you must have access to the Users application. To learn more about access to the Users application, see [Access the Users application](accessing-users.md).

To create a new end user for your applications do the following:

1. From the Users tab click **Create a new User**.

1. Complete the form entering all required fields, and press **Save**. The Users app redirects you to the user detail page.

1. Assign groups and roles to the user.

## Activate and deactivate an existing end user { #activate-deactivate }

A deactivated end user can't log in to any application and has all permissions suspended.

1. To deactivate an end user, from the user detail page, click **Set as Inactive**.

1. To view the list of deactivated users, from the **Users** tab, click **Inactive Users**. To re-activate an end user, enter the user details and click **Set as Active**.

## Delete an existing end user { #delete }

To permanently delete an end user, from the user detail screen, click **Edit this User** and select **Delete this User**.
