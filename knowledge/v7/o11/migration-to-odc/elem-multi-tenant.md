---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/the_asset_cannot_contain_multi_tenant_modules/"}]
---

# The Asset cannot contain multi-tenant modules

[Multi-tenancy](https://www.outsystems.com/tk/redirect?g=6e1bb224-5f33-4233-adc5-57dc98793113) allows a single application server and database server to provide different customers with their own isolated set of computing resources. Currently, OutSystems Developer Cloud doesn’t support multi-tenancy.

This pattern identifies OutSystems 11 (O11) modules with elements configured as multi-tenant - entities, site properties, or timers.

## How to solve

If you are only preparing your code for the conversion, at present, OutSystems recommends not making any changes to modules with findings for this code pattern, while ODC lacks built-in multi-tenancy support.

This pattern isn't supported yet.

You can only proceed with the conversion of ODC assets with modules that don't include multi-tenant elements.
