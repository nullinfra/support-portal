---
type: Navigation
---

# Runtime, monitoring and performance
See also: [AI and Mentor](ai-and-mentor.md), [Data](data.md)

## Known gaps
- [ODC timeouts the customer lacks the access to diagnose](../gaps/odc-timeouts-no-access.md)

## Known incidents
- [Cloud Connector client error - close 1006 abnormal closure](runtime-and-performance/im-3091.md)
- [Debugger - Output values may have empty or false values when executing actions](runtime-and-performance/im-2928.md): Boolean false, empty string, Output values having empty text or false values,…
- [Error - Exception while reading from stream](runtime-and-performance/im-3231.md): Exception while reading from stream, Exception of type 'System.Net.Http.HttpRequestException' was thrown, Error…
- [Incident Models](../both/runtime-and-performance/im.md)
- [Incident Models OutSystems Developer Cloud](runtime-and-performance/im-odc.md)
- [Multiple menu items active at the same time](runtime-and-performance/im-3186.md)
- [OS-APPS-40036](runtime-and-performance/im-3159.md)
- [OS-BERT-60405 - with key inParamId was not found.](runtime-and-performance/im-2952.md)
- [OS-ID-BIZ-40001](runtime-and-performance/im-2958.md)
- [OS-RDBS-GEN-40003](runtime-and-performance/im-3015.md)
- [The auto generation of columns based on Data is not available](runtime-and-performance/im-2357.md)
- [Unable to load applications due to a RequireJS Script Error](runtime-and-performance/im-3102.md): Script error for "@outsystems/runtime-core-js", Mobile application redirects to "There was an error…
- [ZeroWidthSpace found in user name when inspecting HTML](runtime-and-performance/im-3030.md)

## Errors and warnings
- [Streaming errors](../both/runtime-and-performance/intro.md)

## Stream configuration
- fx [Dealing with timeouts on AI agent calls](runtime-and-performance/agent-long-running.md): Raise agent timeout
- hw [Configure analytics streams in the ODC Portal](runtime-and-performance/stream-app-analytics-configure.md): Create analytics stream; Stream status meanings
- hw [Set up the OpenTelemetry Collector](runtime-and-performance/stream-app-analytics-opentelemetry.md): Set up OpenTelemetry Collector
- hw [Stream observability data to Amazon S3](runtime-and-performance/stream-app-analytics-amazon-s3.md): Stream to Amazon S3
- hw [Stream observability data to Datadog](runtime-and-performance/stream-app-analytics-datadog.md): Stream to Datadog
- hw [Stream observability data to Dynatrace](runtime-and-performance/stream-app-analytics-dynatrace.md): Stream observability data from OutSystems Developer Cloud (ODC) apps to Dynatrace with…
- hw [Stream observability data to Elastic](runtime-and-performance/stream-app-analytics-elastic.md): Stream to Elastic
- hw [Stream observability data to New Relic](runtime-and-performance/stream-app-analytics-new-relic.md): Stream to New Relic
- hw [Stream observability data to Splunk](runtime-and-performance/stream-app-analytics-splunk.md): Create analytics stream; Stream to Splunk
- hw [Streaming observability data to APM tools](runtime-and-performance/stream-app-analytics-apm.md): Create analytics stream; Set up OpenTelemetry Collector
- ab [Monitor assets with ODC Analytics](runtime-and-performance/app-health.md): AI model analytics; ODC app analytics

## Debugging toolkit overview
- hw [Breakpoints](runtime-and-performance/breakpoints.md): Manage breakpoints
- hw [Threads](runtime-and-performance/threads.md): Server thread control; Thread debug behavior
- hw [Watches](runtime-and-performance/watches.md): Manage watches
- ab [Debugger reference](runtime-and-performance/debugger-ui-reference.md): Debugger tab reference

## Stream overview
- ab [Streamed log data](runtime-and-performance/stream-app-analytics-log-ref.md)
- ab [Streamed metrics data](runtime-and-performance/stream-app-analytics-metrics-ref.md)
- ab [Streamed trace data](runtime-and-performance/stream-app-analytics-traces-ref.md)
- ab [Streaming observability data](runtime-and-performance/stream-app-analytics-overview.md): Connectivity requirements; Supported APM tools; Analytics Stream overview

## App configuration
- fx [Incorrect offline sync method](runtime-and-performance/incorrect-offline-sync-method.md): ODC offline sync technical debt: fix it by placing sync actions inside…
- fx [Inefficient empty list test](runtime-and-performance/inefficient-empty-list-test.md): Inefficient empty list test: use List.Empty instead of List.Count to avoid an…
- fx [Long server requests timeout](runtime-and-performance/long-server-requests-timeout.md): Configure server request timeout

## Methods for accessing audit log data
- hw [Audit trail](runtime-and-performance/audit-trail.md): Identify audited operations and their scope; Stream audit logs; View audit logs
- hw [Requirements for streaming audit trail logs](runtime-and-performance/audit-trail-requirements.md): Stream audit logs
- hw [Stream audit trail logs](runtime-and-performance/audit-trail-streaming.md): Stream audit logs

## Traces and spans
- hw [Client-side traces](runtime-and-performance/client-side-traces.md): Client-side trace behavior; Enable client-side traces; Client-side trace limits
- hw [Server-side traces](runtime-and-performance/server-side-traces.md): Capture and view traces; Server-side trace overview
- hw [Traces](runtime-and-performance/intro.md): Capture and view traces; Trace retention rules; Traces and spans

## Monitor app issues
- hw [Monitoring and troubleshooting apps](runtime-and-performance/monitor-apps.md): Monitor app issues; ODC observability retention window

## Resource capacity
- ab [Monitor ODC resource capacity](runtime-and-performance/capacity-limits.md): Capacity limits; Optimize usage

## More pages
- fx [Reminder comments](runtime-and-performance/reminder-comments.md): ODC reminder comments flag technical debt in ODC Studio via the Is…
