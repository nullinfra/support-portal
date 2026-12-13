---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/asset_consuming_a_local_storage_entity/"}]
---

# Asset consuming a Local Storage Entity

In ODC, Assets can't have dependencies to Local Storage Entities from other Assets. Furthermore, Libraries can't consume Entities. This means that each App must define its own Local Storage Entities and can't share them with other Apps.

## How to solve

You must solve this pattern in O11, before proceeding with the code conversion to ODC.

### Solve in O11

To solve this pattern, review the O11 to ODC architecture mapping and move the O11 module with the Local Storage Entity to an O11 App, then map that O11 app to the ODC consumer.
