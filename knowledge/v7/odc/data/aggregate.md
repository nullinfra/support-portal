---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/data_management/fetch_data_from_the_database_in_outsystems/query_data_using_aggregates/"}]
---

# Query data using aggregates

Aggregates allow you to fetch data using an optimized query, tailored to your usage. Aggregates automatically absorb changes in the data model and can load the local database's data from the server. They support combining several entities and advanced filtering, and bring only the attributes that are used on the screen or action. Attributes also abstract the underlying model for the developer, allowing attribute renaming and changes to the data type.

In OutSystems Developer Cloud (ODC), you can mash up data from different entities and distinct data sources in an aggregate. To learn more about data mashup, refer to [data mashup](data-mash.md).

**Test Query** and your published app run an aggregate through different paths, so Test Query results and runtime results can differ. Refer to [understand Test Query results](test-query-runtime.md) before you rely on Test Query results in production.

In Mobile and Web Apps, Aggregates can be client-side or server-side:

* Client-side Aggregates run in the client logic. You can use them to get data for your widgets when a Screen or a Block loads.
* Server-side Aggregates run in the server logic. You can use them in the logic flows.

## How to create an aggregate

You can create Aggregates in Screens, Blocks, or Action flows.

### Create an Aggregate in a Screen or Block

To load data on a Screen or Block, right-click the Screen or Block and select **Fetch data from Database**.
An empty Aggregate opens and ODC Studio displays a message on the empty Aggregate that you need to add an Entity.

There are cases when you always need to fetch all records from the database, for example, to populate drop-down box lists. If you fetch all records using a Screen Aggregate, set the **Max. Records** higher than the maximum number of records you expect to fetch. Keep in mind that large amounts of data may slow down the user interface and degrade the responsiveness of the app.

For more information, refer to the [best practices for fetching and displaying data](../screens-blocks-and-events/best-practices-fetch-display-data.md).

### Create an Aggregate in an Action

To add an Aggregate to an Action, drag an **Aggregate** from the toolbox to the flow.

There are cases when you always need to fetch all records from the database, for example, to populate drop-down box lists. If you fetch all records using a Data Action, leave the **Max. Records** field empty. In Data Actions, the **Max. Records** value is optional. If you don't provide a value, the Data Action fetches all records from the database.

 Based on the value of the other attributes, you can add new attributes to the records returned by the aggregate. To learn more about calculated attributes, refer to [calculated aggregate](calculated-attribute-create.md).

See also the best practices for using aggregates in your logic:

* [Don't add aggregates inside a cycle](../logic/best-practices-logic.md#aggregates-inside-cycle)
* [Avoid isolating a single aggregate in an action](../logic/best-practices-logic.md#isolated-aggregates)

## How to add a data source to an Aggregate

1. With the Aggregate open, navigate to **Data** > **Entities** > **Database**.

1. Drag one of the Entities to the Aggregate window.
ODC Studio populates the Aggregate with columns that correspond to the attributes of the Entity. Note that, for example, if your Entity is called **MyEntity**, the Aggregate is automatically called **GetMyEntity**.

## How to add more data sources to an Aggregate

To add more data sources to your Aggregate, follow these steps:

1. With the Aggregate open, in the **Sources** tab, click **Add source**.

1. Click the source you want to add and then click **Select**.

1. Select the join type between your sources.

    For more information, see [supported join types](supported-join-types.md).

To learn more about writing better queries, refer to [writing better queries in aggregates](queries.md).

## Properties

| Name | Description | Mandatory | Default value | Observations |
| ------ | ------------- | ----------- | -------------- | ------------- |
| Name | Identifies an element in the scope where it is defined, like a screen, action, or app. | Yes | | |
| Description | Text that documents the element. | | | Useful for documentation purpose. The maximum size of this property is 2000 characters. |
| Timeout ("Server Request Timeout" for Screen Aggregates) | Maximum time in seconds to wait for the Aggregate to return data before triggering a Communication Exception. Overrides the [default timeout defined at the app level](../deployment-and-lifetime/system-requirements.md#server-request-timeout). | | | Property doesn't exist for client-side Aggregates. There is a [maximum value](../deployment-and-lifetime/system-requirements.md#server-request-timeout). |
| Max. Records | Maximum number of records read from the database. | | | |
| Cache in Minutes | Maximum time content or results are stored in memory. When undefined, nothing is cached. | | | Property not available in client actions. |
| Start Index | Index of the first List item to iterate. Can be an expression. | | | The expression used in this property (if present) is evaluated before the web screen preparation. |
| Fetch | | Yes | At start | |

### Events

| Name | Description | Mandatory | Default value | Observations |
| ------ | ------------- | ----------- | -------------- | ------------- |
| On After Fetch | Action executed after the Aggregate fetches data from the data source. | | | |

## Runtime properties

| Name | Description | Read Only | Type | Observations |
| ------ | ------------- | ---------- | ------- | -------------- |
| List | Collection of records returned by the performed query. | | Record List | |
| Count | Number of records returned by the Count query. | | Long Integer | |
| IsDataFetched | True when data has been fetched from the database and is ready to be used. | Yes | Boolean | |
| HasFetchError | True when there is an error during data fetch due to a server error or communication timeout. | Yes | Boolean | |

## Correct aggregate output

The platform guarantees that the model is valid, and you decide whether the aggregate returns the correct data for your requirement. The following checks are examples, not a complete list.

* **Sources and joins.** The aggregate has the entities that hold the data you need, and the join types match the relationship between them. For more information, refer to [supported join types](supported-join-types.md).
* **Attributes.** The aggregate fetches only the attributes that the screen or action uses.
* **Location.** A screen or block aggregate is client-side and loads data when the screen or block loads. An aggregate in the logic flow is server-side. An action doesn't have an aggregate inside a cycle, and doesn't isolate a single aggregate in its own action.
* **Max. Records.** A screen aggregate that must fetch all records has **Max. Records** higher than the number of records you expect. A data action that must fetch all records leaves **Max. Records** empty.
* **Result.** The records the aggregate returns match your requirement. Test Query and runtime results can differ, so confirm the result in the published app.

To review an existing aggregate, ask Mentor Studio to explain it, for example "Explain what the GetOrdersByStatus Aggregate is doing, specifically the 'Only With' join between Order and ShippingStatus." For more prompt examples, refer to the explain code section of [Prompts for Mentor Studio](../ai-and-mentor/prompts--odc-mentor-studio.md#explain-code).

## Related resources

* For what the platform guarantees and what you validate, refer to [Platform guarantees and AI interpretation](../ai-and-mentor/odc-ai-and-platform.md).
* [Aggregates 101](https://learn.outsystems.com/training/journeys/aggregates-101-634) online course

* [Advanced Aggregates](https://learn.outsystems.com/training/journeys/advanced-aggregates-633) online course
