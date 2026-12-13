---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/introduction_to_log_streaming/configuring_the_log_streaming_service_in_lifetime/stream_logs_to_amazon_s3/"}]
---

# Stream logs to Amazon S3

This article explains how you can set up log streaming from OutSystems applications to Amazon S3.

Stream to Amazon S3 requires an [OpenTelemetry Collector](configure-collector.md) with a specific [AWS S3 contrib exporter](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/awss3exporter#aws-s3-exporter-for-opentelemetry-collector/).
As of June 2024, the [AWS S3 contrib exporter](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/awss3exporter#aws-s3-exporter-for-opentelemetry-collector/) is in [Alpha stability](https://github.com/open-telemetry/opentelemetry-collector#alpha/).
Customers are advised to assess their use case and learn more before adopting it.

## Prerequisites

For a complete list of prerequisites, refer to [Introduction to log streaming](intro--product-log-streaming.md#prerequisites).

## Set up log streaming

To set up the OutSystems log streaming service, using Amazon S3 as the destination storage, follow these steps:

1. Set up the [OpenTelemetry Collector](configure-collector.md).

1. Configure a receiver that accepts HTTP or gRPC connections (refer [here](https://github.com/open-telemetry/opentelemetry-collector/blob/main/receiver/otlpreceiver/README.md) for example) and that uses the [AWS S3 contrib exporter](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/awss3exporter#aws-s3-exporter-for-opentelemetry-collector/).

1. Get the OpenTelemetry Collector endpoint and authentication credentials.

Once you've completed these steps, go to LifeTime and [configure the log streaming service](lifetime-streaming.md).

## Additional resources

Here are some additional helpful documentation:

* [OpenTelemetry Collector contrib exporter for Amazon S3](https://github.com/open-telemetry/opentelemetry-collector-contrib/tree/main/exporter/awss3exporter#aws-s3-exporter-for-opentelemetry-collector/)

* [OpenTelemetry Collector configuration](https://opentelemetry.io/docs/collector/configuration/)
