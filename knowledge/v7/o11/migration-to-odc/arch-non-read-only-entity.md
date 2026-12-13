---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/application_consuming_a_non_read_only_entity/"}]
---

# Application consuming a non-read only Entity

In ODC, only Apps can expose Entities. Furthermore, Apps can only expose weak dependencies. These restrictions mean that Entities can only be exposed as read-only.

## How to solve

This pattern is optional. You can [solve it in O11](#solve-in-o11) before proceeding with the code conversion to ODC.

If you don't solve this pattern in O11, you only need to configure interoperability in ODC. After an app is converted to ODC, it can read and write data in O11 through interoperability. For more information, refer to [Extending O11 with ODC](https://www.outsystems.com/tk/redirect?g=892fab92-4f45-413d-809e-0cb453e46039).

### Solve in O11 {#solve-in-o11}

Depending on your scenario, solve this pattern in one of the following ways:

* Change the Entity to read-only. To allow Entity data manipulation in consumer apps, wrap the entity actions in Service Actions in the producer app. Then, in the consumer apps, replace the consumed entity actions with these CRUD service actions.

* If only one ODC App consumes the Entity, review the O11 to ODC architecture mapping and move the O11 module with the Entity to a new O11 App, then map that O11 App to the ODC consumer.
