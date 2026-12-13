---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/data_management/client_variable/"}]
---

# Client Variable

In Mobile and Reactive Web apps, use Client Variables to store data client-side in a key-value format. For example, use these variables to store configurations and app context data.

Client Variables can only store [basic data types](data-types.md) and [entity identifiers](entity.md#primary-key). The one exception is **Binary** data, which is a basic data type, but can't be stored in client variables.
The amount of data you have available for all Client Variables across an environment depends on the browser.

Client Variables reset to their default values when the user signs out of the app or when the platform signs out the user automatically. However, don't use Client Variables to store sensitive or confidential information.

## Add a Client Variable with Mentor Studio

Create a Client Variable by describing it and the elements that use it in Mentor Studio, and validate the variable and its usages before you publish.

In your prompt, include the following:

* The Client Variable
* Its data type
* The widget or logic that uses it

For example, the following sentences form one prompt:

* "Create a Client Variable named SearchKeyword of type Text."
* "Bind it to the Search input on the Employees screen, and filter the Employee aggregate by FirstName using the variable."

### Validate the Client Variable

The platform guarantees that the model is valid, and you decide whether the Client Variable is correct for your requirement. In the **Data** tab of ODC Studio, check the following:

* The Client Variable has a basic data type or an entity identifier. A **Binary** variable isn't valid.
* The default value is a literal.
* The variable doesn't hold sensitive or confidential information, because Client Variables are stored client-side.
* The widget that sets the value, such as the Input widget, has the **Variable** property set to `Client.` followed by the variable name, for example `Client.SearchKeyword`.
* The logic that reads the value, such as the aggregate filter, references the same variable.
* After you publish the app, the value stays when you change screens or close the browser, and the variable returns to its default value when the user signs out.

## Add a Client Variable manually in ODC Studio {#how-to-use}

This example shows how to use a Client Variable to keep the value of a Search widget. The value of the Client Variable is then used to filter an Aggregate. This value is kept if you change to another screen or close the browser.

1. On the **Data** tab, right-click **Client Variables** and select **Add Client Variable**.

1. Enter a name for the variable, for example `SearchKeyword`.

1. Select the Input widget.

1. On the **Properties** tab, in the **Variable** field, enter `Client.SearchKeyword`.

1. Double-click the aggregate on the Elements tree.

1. On the **Filter** tab, click **Add filter**.

1. Insert the filter condition.

```
    Employee.FirstName like "%" + Client.SearchKeyword + "%"
    ```

1. To save the filter, click **Close**.

After you follow these steps and publish your application, you can test the functionality of the filter in your browser. The text inserted in the Input of the Search widget is stored in the defined Client Variable and is then used to filter the aggregate. When you change to another screen or close your browser, the value is kept and the filter still applies according to that value.

## Properties

| Name | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- |
| Name | Identifies an element in the scope where it is defined, like a screen or action. | Yes | | |
| Description | Text that documents the element. | | | Useful for documentation purpose.; The maximum size of this property is 2000 characters. |
| Data Type | The variable data type. | Yes | | |
| Default Value | Initial value of this element. If undefined, the default value of the data type is used. | | | The default value of a client variable must be a literal. |

## Related resources

The following resources describe prompt examples, the steps to prompt Mentor Studio, and what the platform guarantees.

* For more prompt examples, refer to [Prompts for Mentor Studio](../ai-and-mentor/prompts--odc-mentor-studio.md#ui).
* For the requirements and the steps to prompt Mentor Studio and review the change, refer to [Modify an app with AI in ODC Studio](../studios-and-getting-started/modify-app.md) and [Review and accept the plan](../studios-and-getting-started/how-it-works.md#accept-plan).
* For what the platform guarantees and what you validate, refer to [Platform guarantees and AI interpretation](../ai-and-mentor/odc-ai-and-platform.md).
