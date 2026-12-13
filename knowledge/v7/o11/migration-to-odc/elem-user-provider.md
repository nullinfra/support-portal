---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/the_asset_cannot_contain_modules_having_a_user_provider_different_than_users/"}]
---

# The Asset cannot contain modules having a user provider different than Users

This pattern identifies OutSystems 11 (O11) modules configured with a User Provider other than the default **Users** provider. Converting these modules directly to OutSystems Developer Cloud (ODC) is currently not supported because ODC uses a single, unified user management system:

* In O11, the **User Provider module** property specifies the source for the user records to be used by the module.
O11 includes two default user providers, Users (default) and Service Center, but you can also use other custom user providers. The Users provider handles app end-users and Service Center handles IT users.

* In ODC, the **User Provider module** property doesn't exist. App end-users and IT users exist in the same user provider.

## How to solve

If you are only preparing your code for the conversion, at present, OutSystems recommends not making any changes to modules with findings for this code pattern, while ODC doesn't support segregated user providers.

This pattern isn't supported yet.

You can only proceed with the conversion of apps with Users set as the user provider.
