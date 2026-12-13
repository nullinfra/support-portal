---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/introduction_to_log_streaming/configuring_the_log_streaming_service_in_lifetime/stream_logs_to_datadog/"}]
---

# Stream logs to Datadog

This article explains how you can set up log streaming from OutSystems applications to the Datadog APM tool.

## Prerequisites

For a complete list of prerequisites, refer to [Introduction to log streaming](intro--product-log-streaming.md#prerequisites).

## Set up log streaming

To set up the OutSystems log streaming service, using Datadog as the destination tool, follow these steps:

1. Get the Datadog API key.

1. Set up the [OpenTelemetry Collector](configure-collector.md) with Datadog as the exporter.

1. Get the OpenTelemetry Collector endpoint and authentication credentials.

Once you've completed these steps, go to LifeTime and [configure the log streaming service](lifetime-streaming.md).

## Additional resources

Here are some additional helpful documentation, links, and articles:

* [Datadog API and Application Keys](https://docs.datadoghq.com/account_management/api-app-keys/)

* [OpenTelemetry in Datadog](https://docs.datadoghq.com/opentelemetry/)

* [OpenTelemetry Collector configuration](https://opentelemetry.io/docs/collector/configuration/)
