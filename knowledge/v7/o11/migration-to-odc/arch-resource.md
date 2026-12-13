---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/asset_consuming_a_resource/"}]
---

# Asset consuming a Resource

In ODC, Assets can't have dependencies to Resources from other Assets.

## How to solve

You must solve this pattern in O11, before proceeding with the code conversion to ODC.

### Solve in O11

Depending on your scenario, solve this pattern in one of the following ways:

* If several ODC assets consume the Resource, replicate the Resource in each of the ODC consumer assets.

* If only one ODC asset consumes the Resource, review the O11 to ODC architecture mapping and consider moving the image to an app mapped to the ODC asset.
