---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/"}]
---

# Integration with external systems

OutSystems Developer Cloud (ODC) provides various options for integrating with your external systems. Depending on your specific requirements, you can choose the most suitable option for a seamless integration:

* [AI Integration](../ai-and-mentor/intro--odc-build-ai-powered-apps.md) - Build intelligent apps by connecting your [AI models](../ai-and-mentor/ai-models.md), [agentic apps](../ai-and-mentor/agentic-apps.md), and [grounding data](../ai-and-mentor/agentic-apps.md#grounding).

* [OutSystems Data Fabric](../data/intro--odc-external-databases.md) - Enables you to query your external data seamlessly and use [data mashup](../data/data-mash.md) to combine data from different sources. Take the following into consideration:

    * Make sure ODC [supports your external data sources](../deployment-and-lifetime/system-requirements.md#supported-external-data-sources).

    * When data mashup is required, make sure Data Fabric [record limit](../data/data-mashup-errors.md) complies with your app needs.

* [REST APIs](intro--odc-consume_rest.md) - Enables you to retrieve or manipulate information from external systems that provide REST APIs for that effect.

* [Custom code](intro--odc-external-logic.md) - Enables you to integrate with your external systems for use cases that can't be fully covered using the above integrations.
