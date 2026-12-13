---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/adding_data_and_logic/data_action/"}]
---

# Data Action

Data Actions are server-side processes that fetch complex data from databases or external systems. They execute after the [Screen](../screens-blocks-and-events/intro--product-screens.md) loads, running concurrently with client-side [Aggregates](../data/class-aggregate.md).

Avoid doing any login operations in Data Actions. Data Actions coincide with other server requests, making it unclear which will ultimately override the cookies.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Description</td><td>Text that documents the element.</td><td></td><td></td><td>Useful for documentation purposes.<br/>The maximum size of this property is 2000 characters.</td></tr><tr><td>Server Request Timeout</td><td>Maximum time in seconds to wait for the Data Action to return data before triggering a Communication Exception. Overrides the default timeout defined on the module.</td><td></td><td></td><td></td></tr><tr><td>Fetch</td><td></td><td>Yes</td><td>At start</td><td></td></tr><tr><th colspan="5">Events</th></tr><tr><td>On After Fetch</td><td>Action executed after the aggregate fetches data from the data source.</td><td></td><td></td><td></td></tr></tbody></table>

## Runtime Properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| IsDataFetched | True when data has been fetched from the database and is ready to be used. | Yes | Boolean | |
| HasFetchError | True when there is an error during data fetch due to a server error or communication timeout. | Yes | Boolean | |
