---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/asset_consuming_a_screen_in_mobile_app/"}]
---

# Asset consuming a Screen in mobile app

A dependency to a Screen is a strong dependency, and in ODC, dependencies to other Apps must be weak dependencies. This means that it's not possible to consume Screens from other Apps.

Libraries can't share Screens, nor consume Screens from Apps.

## How to solve

You must solve this pattern in O11, before proceeding with the code conversion to ODC.

### Solve in O11

To solve this pattern, review the O11 to ODC architecture mapping considering the following options:

* If only one ODC App consumes the Screen, move the O11 Module to a new O11 App, than map that O11 app to the ODC consumer.

* If several ODC Apps consume the Screen, ensure all consumers O11 Apps are mapped to the same consumer ODC App, and that the Screen is part of an O11 Module that belongs to an O11 App mapped to the consumer ODC App.

* If one or more ODC Libraries consume the Screen, ensure that the consumption of the Screen is moved to an O11 Module belonging to an O11 app mapped to an ODC App instead of to an ODC Library.
