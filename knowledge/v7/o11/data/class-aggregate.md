---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/data/handling_data/queries/aggregate/"}]
---

# Aggregate

Aggregates allow you to fetch data using an optimized query, tailored to your usage. Aggregates automatically absorb changes in the data model and can load the local database's data from the server. They support combining several entities and advanced filtering, and bring only the attributes that are used on the screen or action. Attributes also abstract the underlying model for the developer, allowing attribute renaming and changes to the data type.

In Mobile and Reactive Web Apps, Aggregates can be client-side or server-side:

* Client-side Aggregates run in the client logic. You can use them to get data for your widgets when a Screen or a Block loads.
* Server-side Aggregates run in the server logic. You can use them in the logic flows.

In Traditional Web Apps, Aggregates can only be server-side. To load data on a screen, add an Aggregate to the **Preparation** action.

## How to create an Aggregate

You can create Aggregates in Screens, Blocks, or Action flows.

### Create an Aggregate in a Screen or Block

To load data on a Screen or Block, right-click the Screen or Block and select **Fetch data from Database**.
An empty Aggregate opens and Service Studio displays a message on the empty Aggregate that you need to add an Entity.

There are cases when you always need to fetch all records from the database, for example, to populate drop-down box lists. If you fetch all records using a Screen Aggregate, set the **Max. Records** higher than the maximum number of records you expect to fetch. Keep in mind that large amounts of data may slow down the user interface and degrade the responsiveness of the app.

### Create an Aggregate in an Action

To add an Aggregate to an Action, drag an **Aggregate** from the toolbox to the flow.

There are cases when you always need to fetch all records from the database, for example, to populate drop-down box lists. If you fetch all records using a Data Action, leave the **Max. Records** field empty. In Data Actions, the **Max. Records** value is optional. If you don't provide a value, the Data Action fetches all records from the database.

## How to add a data source to an Aggregate

1. With the Aggregate open, navigate to **Data** > **Entities** > **Database**.

1. Drag one of the Entities to the Aggregate window.
Service Studio populates the Aggregate with columns that correspond to the attributes of the Entity. Note that, for example, if your Entity is called **MyEntity**, the Aggregate is automatically called **GetMyEntity**.

For more information, see the [How To Fetch Data in an Aggregate](https://www.outsystems.com/training/lesson/1943/demo-how-to-fetch-data-in-an-aggregate) demo.

## How to add more data sources to an Aggregate

To add more data sources to your Aggregate, follow these steps:

1. With the Aggregate open, in the **Sources** tab, click **Add source**.

1. Click the source you want to add and then click **Select**.

1. Select the join type between your sources.
For more information, see [Supported Join Types](supported-join-types.md).

For more information, see the [How To Fetch Data from Multiple Sources in Aggregates](https://www.outsystems.com/training/lesson/1974/demo-how-to-fetch-data-from-multiple-sources-in-aggregates) demo.

## Filtering and sorting data

Once you have your Aggregate with its sources defined, you can filter and sort your results:

* To add filters to your Aggregate, follow the steps in [Filter Query Results](filter-results.md).
For more information, see the [How to Filter Data in an Aggregate](https://www.outsystems.com/tk/redirect?g=81a14fff-6fcc-44ef-aedb-75fb9e534d54) demo.

* To sort the results of your Aggregate, follow the steps in [Sort Results in an Aggregate](sort-aggregate.md).
For more information, see the [How To Sort Data in an Aggregate](https://www.outsystems.com/tk/redirect?g=089de161-f9dd-4dbb-8d1c-18e84b564779) demo.

## Advanced use cases

* If you don't want the columns of your Aggregate to include repeated values, follow the steps in [Get Distinct Values from the Database](distinct.md).

* To calculate values based on groups of identical data using Aggregate functions, follow the steps in [Calculate Values from Grouped Data](group-calculate.md).
For more information, see the [How To Create Aggregation Functions in Aggregates](https://www.outsystems.com/tk/redirect?g=cb2720f1-e5dc-4079-bcf3-0e25439cb241) demo.

* To create a new attribute based on the value of other attributes, you can define your own expression to calculate the values. Follow the steps in [Create a Calculated Attribute in an Aggregate](calculated-attribute-create.md).
For more information, see the [How To Create Calculated Attributes in Aggregates](https://www.outsystems.com/tk/redirect?g=6ef8f3ee-0497-42f0-b266-5d7b6454ce2a) demo.

## Showing data

* To display an Aggregate's data, follow the steps in [Show data in a widget](fetch-display.md#show-data-in-a-widget).

* If you don't want to load all data of a Screen at the same time, you can [implement asynchronous data fetching](async-fetch-aggregates.md).

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Description</td><td>Text that documents the element.</td><td></td><td></td><td>Useful for documentation purpose.<br/>The maximum size of this property is 2000 characters.</td></tr><tr><td>Timeout</td><td>Maximum time in seconds to wait for the Aggregate to return data before triggering a Communication Exception. Overrides the default timeout defined on the module.</td><td></td><td></td><td>If there is no value specified in this property, the timeout corresponds to the "Default query timeout" parameter specified in the Platform Server Configuration Tool.<br/>Property not available in client actions.</td></tr><tr><td>Cache in Minutes</td><td>Maximum time content or results are stored in memory. When undefined, nothing is cached.</td><td></td><td></td><td>Property not available in client actions.</td></tr><tr><td>Max. Records</td><td>Maximum number of records read from the database.</td><td></td><td></td><td>In Traditional Web App only. If undefined, the default value is:<br/> – In widgets: StartIndex + LineCount + 1;<br/> – Exporting to Excel: No limit.</td></tr><tr><td>Start Index</td><td>Index of the first List item to iterate. Can be an expression.</td><td></td><td></td><td>The expression used in this property (if present) is evaluated before the web screen preparation.</td></tr><tr><td>Fetch</td><td></td><td>Yes</td><td>At start</td><td></td></tr><tr><th colspan="5">Events</th></tr><tr><td>On After Fetch</td><td>Action executed after the Aggregate fetches data from the data source.</td><td></td><td></td><td></td></tr></tbody></table>

## Runtime Properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| List | Collection of records returned by the performed query. | | Record List | |
| Count | Number of records returned by the Count query. | | Long Integer | |
| IsDataFetched | True when data has been fetched from the database and is ready to be used. | Yes | Boolean | |
| HasFetchError | True when there is an error during data fetch due to a server error or communication timeout. | Yes | Boolean | |
