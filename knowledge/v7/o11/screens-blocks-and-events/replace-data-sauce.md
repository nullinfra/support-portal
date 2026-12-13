---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/getting_started/getting_started_with_your_own_app_use_case/using_your_data_in_the_ui/"}]
---

# Using your data in the UI

Only applies to Windows-only Service Studio.

Learn more about how you can customize your app by replacing the sample data in your use-case app with your own data.

## Prerequisites

Before you get started make sure that:

* You have the external data in your app's module by following the [Use external data in your app article](../data/get-external-data.md).

## Replacing data in screens

After completing the tutorial, and depending on your use case, your app includes one or more of the following type of screens:

* A **list screen**, that shows data in a table, a gallery or a list. These screens usually include features like pagination and filters.

* A **detail screen**, that shows details about a single data point. These screens may include a sub-list of data related to the detailed data point.

* A **form screen**, that lets users input data.

Get more info about the specific screens you create for your app use case [here](../studios-and-getting-started/understand-create-app.md).

Depending on the external data system you are using, check each one the following sections to know how to use your data in your app use case.

### Using data from an external database or from an excel file

If you created an **order management** app, a **field services** app, a **retail catalog** app, a **city inspections** app, an **energy portal** app, or a **sales CRM** app, follow these steps:

1. In the list screen, replace the data in the table, gallery or list by following this [guide](replace-data.md#replace-data-automatically).

1. In the list screen, replace the data in the filters part by following this [guide](replace-data.md#replace-data-manually).

1. In the detail screen, if you have a list, replace its data by following this [guide](replace-data.md#replace-data-automatically).

1. In the detail screen, replace the data by following this [guide](replace-data.md#replace-data-manually).

1. Publish your module by selecting **1-Click Publish**.

1. Test your app by selecting **Open in browser**.

If you created a **retail banking** app, follow these steps:

1. In the detail screen, replace the Check Balance list data by following this [guide](replace-data.md#replace-data-automatically).

1. In the detail screen, replace the data by following this [guide](replace-data.md#replace-data-manually).

1. Publish your module by selecting **1-Click Publish**.

1. Test your app by selecting **Open in browser**.

### Using data from a System of Record (SoR)

If you created an **order management** app, a **field services** app, a **retail catalog** app, a **city inspections** app, an **energy portal** app, or a **sales CRM** app, follow these steps:

1. In the list screen, replace the data by following this [guide](replace-data.md#replace-data-manually).

1. In the detail screen, replace the data by following this [guide](replace-data.md#replace-data-manually).

1. Publish your module by selecting **1-Click Publish**.

1. Test your app by selecting **Open in browser**.

If you created a **retail banking** app, follow these steps:

1. Replace the data in your detail screen, by following this [guide](replace-data.md#replace-data-manually).

1. Publish your module by selecting **1-Click Publish**.

1. Test your app by selecting **Open in browser**.
