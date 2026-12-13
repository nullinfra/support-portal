---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/streaming_observability_data/configure_analytics_streams_in_the_odc_portal/stream_observability_data_to_datadog/"}]
---

# Stream observability data to Datadog

This article explains how you can stream observability data from ODC apps to the **Datadog** APM tool.

## Prerequisites

Before streaming observability data to **Datadog**, ensure you have a subscription to the **Analytics Stream**. Contact your account manager for provisioning.

## Set up streaming observability data to Datadog

To configure streaming observability data, using **Datadog** as the destination tool, follow these steps:

1. Get the Datadog API key.

1. Set up the [OpenTelemetry Collector](stream-app-analytics-opentelemetry.md) with Datadog as the exporter.

1. Get the OpenTelemetry Collector endpoint and authentication credentials.

Once you've completed these steps, go to the ODC Portal and [configure a stream](stream-app-analytics-configure.md).

## Additional resources

Here are some additional helpful documents, links, and articles:

* [Datadog API and Application Keys](https://docs.datadoghq.com/account_management/api-app-keys/)

* [OpenTelemetry in Datadog](https://docs.datadoghq.com/opentelemetry/)

* [OpenTelemetry Collector configuration](https://opentelemetry.io/docs/collector/configuration/)

## Related resources

* [Streaming observability data](stream-app-analytics-overview.md)

* [Streaming observability data to APM tools](stream-app-analytics-apm.md)

* [Set up the OpenTelemetry Collector](stream-app-analytics-opentelemetry.md)

* [Configure analytics streams in the ODC Portal](stream-app-analytics-configure.md)
