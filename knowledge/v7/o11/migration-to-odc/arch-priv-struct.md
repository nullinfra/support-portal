---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/asset_consuming_a_private_structure/"}]
---

# Asset consuming a private Structure

In O11, you can set Structures as public and share them between modules.

In ODC, Structures are private by default and you can't manually set them as public. Only when you use a Structure as the data type of a Service Action parameter, ODC automatically makes that Structure available to consuming assets.

## How to solve

You must solve this pattern in O11, before proceeding with the code conversion to ODC.

### Solve in O11

Depending on your scenario, solve this pattern in one of the following ways:

* Create a copy of the Structure in the consuming module. Use this approach when the Structure isn't used in Service Action parameters.

* Use the Structure as a parameter of a Service Action exposed by the producer and referenced in the consumer.
