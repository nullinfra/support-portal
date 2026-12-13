---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/streaming_observability_data/configure_analytics_streams_in_the_odc_portal/stream_observability_data_to_elastic/"}]
---

# Stream observability data to Elastic

This article explains how you can stream observability data from ODC apps to the Elastic APM tool.

## Prerequisites

Before streaming observability data to **Elastic**, ensure you have a subscription to the **Analytics Stream**. Contact your account manager for provisioning.

## Set up streaming observability data to Elastic

* The Elastic Observability services and Kibana plugins must be deployed alongside the Elasticsearch cluster to complete the following steps.

To enable streaming observability data using **Elastic** as the destination tool, you need the **Elastic URL** and **Secret token** values. Once you have these, go to the ODC Portal and [configure a stream](stream-app-analytics-configure.md).

## Additional resources

Here are some additional helpful documents, links, and articles:

* [Elastic Observability](https://www.elastic.co/observability)

* [OpenTelemetry integration in Elastic](https://www.elastic.co/guide/en/apm/guide/8.6/open-telemetry.html)

* [OpenTelemetry Collector configuration](https://opentelemetry.io/docs/collector/configuration/)

## Related resources

* [Streaming observability data](stream-app-analytics-overview.md)

* [Streaming observability data to APM tools](stream-app-analytics-apm.md)

* [Set up the OpenTelemetry Collector](stream-app-analytics-opentelemetry.md)

* [Configure analytics streams in the ODC Portal](stream-app-analytics-configure.md)
