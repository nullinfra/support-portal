---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_apis/charts_api_v2/charts/pie_chart/"}]
---

# Pie Chart

This example shows how you can create a simple Pie Chart showing the labels of the data points instead of the legend.

1. From the Toolbox, drag the **Pie Chart** widget to the Screen.

1. On the **Properties** tab, click **[+]** to expand the **DataPointList** property.

1. Click **+[0]** and set the **Label** and **Value** properties using fixed data or variable data.

    This example uses fixed data. These properties define the first data point. Each data point corresponds to a slice on the pie chart.

1. To add more data points, repeat steps 2 and 3.

1. To show each of the data point values, in the **AddOns** placeholder, click **SeriesStyling**, and on the **Properties** tab, set the **ShowDataPointValues** property to **True**.

    **Note**: Since the **SeriesName** property was not set, this property is applied to all of the series.

1. To remove the chart legend, delete the **Chart Legend** Addon.

After following these steps, you can publish your module:
