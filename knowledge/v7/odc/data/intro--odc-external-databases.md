---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/integrate_with_external_data_sources_using_data_fabric/"}]
---

# Integrate with external data sources using Data Fabric

OutSystems Data Fabric simplifies access and integration of complex enterprise data into your app. You can aggregate information from hundreds of sources, such as Salesforce or SAP, eliminating the complexity of combining data across different systems.

Regardless of the external system you're integrating with, Data Fabric enables you to use [Aggregates](aggregate.md) or [SQL nodes](use-sql.md) to query data seamlessly.

How it works:

1. First, from the ODC Portal, admins [create connections](create-connection-external-data.md) to the external data source and select the entities. For the supported external data sources, refer to the [OutSystems system requirements for ODC](../deployment-and-lifetime/system-requirements.md#supported-external-data-sources).
1. Then, in ODC Studio, developers use Aggregates or SQL nodes to fetch the data in their apps, having the option to [combine data from different data sources](data-mash.md).

## Related resources

* See how OutSystems [handles your external data in Data Fabric](../architecture-and-quality/intro--odc-platform-architecture.md#data-fabric).

* [Integrate with External Databases (ODC)](https://learn.outsystems.com/training/journeys/integrate-external-databases-odc-2644) online course
