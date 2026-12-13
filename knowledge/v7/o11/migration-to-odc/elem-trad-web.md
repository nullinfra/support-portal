---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/asset_cannot_contain_traditional_web_modules/"}]
---

# Asset cannot contain Traditional Web modules

In ODC, all Web apps are reactive. Traditional Web apps aren't supported. This means that if your ODC asset is mapped to one or more O11 apps that include Traditional Web modules, you must either convert these modules to Reactive Web modules in O11 or use a conversion mode that doesn't convert the UI.

## How to solve

Depending on your scenario, choose one of the following options:

* If you need the UI of the Traditional Web modules in ODC, [solve this pattern in O11](#solve-in-o11) before proceeding with the code conversion to ODC.

* If you only need the data and logic, or you plan to rebuild the UI in ODC, select the **Data and logic** or **Data** mode for the ODC asset. The conversion removes the Traditional Web elements. For more information, refer to [Choose a conversion mode](plan-map-in-tool.md#choose-a-conversion-mode).

### Solve in O11 {#solve-in-o11}

Depending on your scenario, solve this pattern in one of the following ways:

* Traditional Web modules that only contain logic can be [converted to Service modules](../architecture-and-quality/convert-to-service.md) as follows:

    1. In Service Studio, open the module you want to convert.

    1. Convert the Traditional Web module to a Service module.

* For Traditional Web modules that contain UI elements, the entire module must be converted into a Reactive Web module. For more information on how to do this, refer to [Introduction to migrating Traditional Web to Reactive Web Apps](https://www.outsystems.com/tk/redirect?g=6fd52b69-653d-4384-b9fe-7e30b698609b).
