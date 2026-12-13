---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/introduction_to_log_streaming/configuring_the_log_streaming_service_in_lifetime/stream_logs_to_elastic/"}]
---

# Stream logs to Elastic

This article explains how you can set up log streaming from OutSystems applications to the **Elastic** APM tool.

## Prerequisites

For a complete list of prerequisites, refer to [Introduction to log streaming](intro--product-log-streaming.md#prerequisites).

## Set up log streaming

* Native Elastic APM OpenTelemetry log ingestion is only available in version 8.0 onwards.

* The Elastic Observability services and Kibana plugins must be deployed alongside the Elasticsearch cluster to complete the following steps.

To set up the log streaming to Elastic, you need the **Elastic URL** and **Secret token** values. Once you have these, go to LifeTime and [configure the log streaming service](lifetime-streaming.md).

## Additional resources

* [Elastic Observability](https://www.elastic.co/observability)

* [OpenTelemetry integration in Elastic](https://www.elastic.co/guide/en/apm/guide/8.6/open-telemetry.html)

* [OpenTelemetry Collector configuration](https://opentelemetry.io/docs/collector/configuration/)
