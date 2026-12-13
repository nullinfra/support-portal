---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/module_with_a_user_provider_different_than_users/"}]
---

# Module with a user provider different than Users

[User management](https://www.outsystems.com/tk/redirect?g=9e0fb9b7-d2b0-419f-a5d8-5b5ed730da5e) in OutSystems Developer Cloud (ODC) is different from [OutSystems 11 (O11)](../identity-users-security/intro--product-user-management.md):

* O11 includes two default user providers, **Users** (default) and **Service Center**, but you can also [use other custom user providers](../identity-users-security/single-sign-on.md#different-user-provider). The **Users** provider handles app end-users and **Service Center** handles IT users.

* ODC uses a single unified user management system. App end-users and IT users exist in the same user provider.

For [O11 modules configured as user provider](../identity-users-security/single-sign-on.md#different-user-provider), the **Effective User Provider** module can be changed in the Service Center console, affecting all modules using that user provider.

This pattern identifies modules in the database of the assessed environment with an effective user provider different from **Users**. The conversion tool doesn't yet support data migration for this scenario.

## How to solve

If you are only preparing your code for the conversion, at present, OutSystems recommends not making any changes to your data while ODC doesn't support segregated user providers.

This pattern isn't supported yet.

You can only proceed with data migration of ODC assets where all modules use **Users** as the user provider or the effective user provider.
