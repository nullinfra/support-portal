---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/asset_consuming_an_image_from_an_application/"}]
---

# Asset consuming an Image from an Application

A dependency to an Image is a strong dependency, and in ODC, dependencies to other Apps must be weak dependencies. This means that the Image must either be part of the consumer ODC asset, or the Image must be shared by an ODC Library.

## How to solve

You must solve this pattern in O11, before proceeding with the code conversion to ODC.

### Solve in O11

Depending on your scenario, review the O11 to ODC architecture mapping considering the following options:

* If only one ODC App or Library consumes the Image, move the O11 Module with the Image to a new O11 App, then map that O11 App to the ODC consumer.

* If several ODC Apps or Libraries consume the Image, convert the O11 Module with the Image to an O11 Library Module, move that O11 Module to a new O11 Ap, and then map that O11 App to an ODC Library.
