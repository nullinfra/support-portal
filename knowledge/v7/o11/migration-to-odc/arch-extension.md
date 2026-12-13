---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/asset_consuming_an_extension/"}]
---

# Asset consuming an extension

An [Extension](../integrations/extension--product-getting-started.md) is a set of actions, structures, and entities, defined in Integration Studio, that allows integration with external systems and the usage of custom C# code.

If you are only preparing your code for the conversion, at present, OutSystems recommends not making any changes to O11 extensions. OutSystems is working on automating the conversion of O11 Custom Code to ODC Custom Code.

For Extensions with external database connections, in order to take full benefit of ODC data fabric it's highly recommended that all external database connections are reviewed.

For Extensions with Custom C# code, ODC custom code runs under different premises than O11 custom code, and we highly recommend that a deeper analysis is done to ensure that the code run as expected in ODC

## How to solve

You must solve this pattern in ODC, after proceeding with the code conversion to ODC.

### Solve in ODC

If you are only preparing your code for the conversion, at present, OutSystems recommends not making any changes to O11 extensions. OutSystems is working on automating the conversion of O11 Extensions to ODC custom code or external data connections.

If you want to manually implement your Extension's functionality in ODC, solve this pattern in one of the following ways:

* If you Extension connects to an [external data source that's supported in ODC](https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/integrate_with_external_data_sources/#supported-systems), create the [integration with external data sources in ODC](https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/integrate_with_external_data_sources/).

* If you Extension extends your apps with custom C# code, create and release an ODC Library that [extend your apps with external logic using custom code](https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/extend_your_apps_with_external_logic_using_custom_code/). You must use the external SDK libraries to port your extension code to be [compatible with .NET 8.0 libraries](https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/extend_your_apps_with_external_logic_using_custom_code/external_libraries_sdk_readme/#prerequisites). Check out the [Extending Apps with External Logic Custom Code](https://www.outsystems.com/tk/redirect?g=A7E04701-A3EE-409A-81A9-2133340E78E9) online training course to learn how to integrate with custom code in ODC.
