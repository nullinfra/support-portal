---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/data_management/fetch_data_from_the_database_in_outsystems/"}]
---

# Fetch data from the database in OutSystems

When developing apps, you often need to fetch data from a database to display it on the screen. An efficient approach to retrieving data from databases in OutSystems is to use an [Aggregate](aggregate.md).

[Entities](entity.md) serve as the data sources, while aggregates access and organize that data for specific app purposes. Aggregates can perform various operations, such as combining data from multiple entities using joins, applying filters to retrieve specific data, and sorting data for display or further processing.

To learn more about fetching data from the database and displaying it on the screen, refer to [fetch display](fetch-display.md).

## Fetch data with Mentor Studio

You can describe the data you need to Mentor Studio, which proposes the aggregate for you to review before it changes your app. The platform guarantees the aggregate is valid, and you check that it returns the correct data. For the characteristics of a correct aggregate, refer to [Correct aggregate output](aggregate.md#correct-aggregate-output).
