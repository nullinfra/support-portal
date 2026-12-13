---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/module_with_data_in_multiple_tenants/"}]
---

# Module with data in multiple tenants

[Multi-tenancy](https://www.outsystems.com/tk/redirect?g=6e1bb224-5f33-4233-adc5-57dc98793113) allows a single application server and database server to provide different customers with their own isolated set of computing resources. Currently, OutSystems Developer Cloud (ODC) doesn’t support multi-tenancy.

In OutSystems 11, tenants are associated with a user provider. By default, the user provider is **Users** module, but you can [use other custom user providers](../identity-users-security/single-sign-on.md#different-user-provider).

Initially, the effective user provider only has its default tenant. Then additional tenants can be created to enable multi-tenancy.

This pattern identifies modules in the database of the assessed environment with data in those additional tenants, besides the default tenant. The conversion tool doesn't yet support data migration for this scenario.

## How to solve

If you are only preparing for the conversion, at present, OutSystems recommends not making any changes to your data while ODC lacks built-in multi-tenancy support.

This pattern isn't supported yet.

You can only proceed with data migration of ODC assets that only contain modules where the only active tenant is the default tenant.
