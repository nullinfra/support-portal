---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/the_asset_cannot_contain_soap/"}]
---

# The Asset cannot contain SOAP

SOAP is an integration technology that has seen a significant reduction in its use over time. So at this point, ODC does not support SOAP (consumption or exposure).

## How to solve

To proceed with the conversion of other ODC assets without SOAP, follow the steps in the following sections.

### Expose SOAP

Consider exposing the same functionality using REST APIs instead of SOAP Web Services.

### Consume SOAP

Consider the following options:

* Use an integration platform such as Enterprise Service Bus (ESB) or an API Gateway Management that can translate between different systems. Use REST on the OutSystems side to connect to the integration platform and continue to use SOAP between the integration platform and the external system.

* In ODC, implement the SOAP Consume using [ODC custom code](https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/extend_your_apps_with_external_logic_using_custom_code/supporting_soap_in_odc/).

Ensure the O11 modules with findings for this code pattern aren't mapped to any ODC Assets. Either move the module with SOAP Consume to an app that isn't mapped to an ODC Asset, or replace the SOAP Consume usage with a placeholder action that you can later replace in ODC.
