---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_apis/charts_api_v2/charts/area_chart/"}]
---

# Area Chart

This example shows how you can create a simple Area Chart with a Stacked Series.

1. From the Toolbox, drag the **Area Chart** widget to the Screen.

1. On the **Properties** tab, click **[+]** to expand the **DataPointList** property.

1. Click **+[0]** and set the **Label** and **Value** properties using fixed data or variable data.

    This example uses fixed data. These properties define the first data point. Each data point corresponds to a point on the area chart.

1. Set the **SeriesName** property.

1. To add more data points, repeat steps 2 and 3.

1. To enable the Stacked Series, set the **StackingType** property to **Entities.StackingType.Stacked**.

After following these steps, you can publish your module:
