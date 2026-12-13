---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/integration_with_external_systems/use_rest_apis_in_your_app/refresh_a_rest_web_service/"}]
---

# Refresh a REST web service

To modify the list of consumed REST API methods, you can refresh the REST service in ODC Studio.
You can choose to [modify the API methods manually](#manually-update-a-single-rest-api-method) as well.

To refresh a REST API service:

1. In the **Logic** tab, expand the **Integrations** folder and then expand **REST**.

1. Under **REST**, right-click the REST API and select **Refresh REST API**. In this example, the name of the REST API is **Customers**.

1. In the Refresh REST API popup, click **Yes**.

    When you click **Yes**, any changes made to the previous version are lost.

1. Enter the REST API URL or upload a new file, and click **Refresh Methods**.

    In this example, the URL points to a JSON file that contains the complete list of REST methods.

1. Select the methods you would like to consume.

    Note that:

    * The methods you select overwrite previously consumed methods for the service. Ensure you select all methods you want to consume, even if they haven't changed.
    * The following settings are **not** overridden when you refresh:

        * Basic authentication
        * Advanced settings (Date Format, On Before Request and On After Response)
        * HTTP headers

    The method format displays as **method name/relative endpoint** and, if applicable, **(Deleted)** or **(outdated)**.

    Where:

    * method name = the method you may select to consume or update
    * /relative endpoint = endpoint relative to the base URL
    * (Deleted) or (outdated) = if applicable, identifies methods that were previously imported but no longer exist in the latest specification

    This example shows all available methods selected. **GetCustomersWithOrders** shows as **Deleted**, which means you can't select it.

1. Click **Finish** to add the selected methods.
Next, see [Adapt your application to the changes](#adapt-your-application-to-the-changes).

## Manually update a single REST API method

Before the refresh option existed, you could update a method using the following more manual approach. This approach is still valid.

To update a method using this procedure, look at the REST API documentation to understand what needs to change when invoking the REST API method.

To manually update a REST method:

1. In the **Logic** tab, open the **Integrations** folder and expand the REST element containing the method you want to change.

1. Double-click on the REST API Method you want to change.

1. Update the REST API Method information to reflect the change you want to execute, such as adding new parameters to the request structure:

1. Click **Finish**.

## Adapt your application to the changes

When you change the definition of the REST API method, OutSystems automatically updates the REST API Method and the associated structures according to your changes:

You can now adapt the action flows or screens of your application to reflect the updated functionality.
