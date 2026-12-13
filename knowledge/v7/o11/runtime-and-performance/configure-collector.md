---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/introduction_to_log_streaming/configuring_the_log_streaming_service_in_lifetime/set_up_the_opentelemetry_collector/"}]
---

# Set up the OpenTelemetry Collector

This article explains how to set up the OpenTelemetry collector for Application Performance Monitoring (APM) tools that don't support native ingestion of OpenTelemetry data.

## Prerequisites

You must have a functioning OpenTelemetry Collector. The collector is an external, customer-managed component that resides within your own infrastructure. It acts as the intermediary gateway to receive telemetry from OutSystems.

For a complete list of prerequisites, refer to [Introduction to log streaming](intro--product-log-streaming.md#prerequisites).

## Set up OpenTelemetry Collector

To receive logs in Datadog, Splunk or Amazon S3, you must set up an OpenTelemetry Collector:

1. Download the latest release of the OpenTelemetry Collector Contrib distribution, from [OpenTelemetry’s GitHub repository](https://github.com/open-telemetry/opentelemetry-collector-releases/releases).

1. Install and deploy the OpenTelemetry Collector.

1. Set up the OpenTelemetry Collector.

    Add the APM tool exporter and security information to the collector config file. The configuration information varies depending on the type of the APM tool.

1. Run the OpenTelemetry Collector.

* If the OpenTelemetry Collector implementation is OTLP over HTTP, according to the [OpenTelemetry specification](https://opentelemetry.io/docs/specs/otlp/#otlphttp-request) then, the default URL path for requests that carry log data is `v1/logs`. In this case, you must add this path to the URL endpoint in LifeTime, for example: `https://my-colletor.com/v1/logs`.

* To avoid unexpected connection failures, keep track and renew the SSL/TLS certificate used in the OpenTelemetry Collector before the expiration date.

* When selecting the **Other** connection type, each batch of streamed data can reach up to 9.8 MB in size. Ensure your OpenTelemetry Collector is configured to accept payloads of this size to avoid log rejection.

## Example file with a basic configuration

The following configuration provides a basic working example for **Datadog**. It secures the OpenTelemetry Collector with basic authentication.

```
    extensions:
       basicauth/server:
          htpasswd:
            inline:
              user:password

    receivers:
       otlp:
          protocols:
            grpc:
              auth:
                 authenticator: basicauth/server

    exporters:
      datadog:
        api:
          site: <DD_SITE>
          key: <DD_API_KEY>

    service:
      extensions: [basicauth/server]
      pipelines:
        traces:
          receivers: [otlp]
          exporters: [datadog]
        metrics:
          receivers: [otlp]
          exporters: [datadog]
        logs:
          receivers: [otlp]
          exporters: [datadog]

   ```

* Replace **DD_SITE** with your **Datadog site**. The default is **datadoghq.com**.

* Replace **DD_API_KEY** with your **Datadog API key**.
