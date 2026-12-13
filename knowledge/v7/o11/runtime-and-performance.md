---
type: Navigation
---

# Runtime, monitoring and performance
See also: [Logic](logic.md), [OutSystems Cloud](outsystems-cloud.md), [Business processes (BPT) and Workflow Builder](workflows-and-bpt.md)

## Known incidents
- [appsettings.json is publicly accessible](runtime-and-performance/im-3247.md)
- [Button Group validation message in an unexpected location](runtime-and-performance/im-2534.md)
- [Client-side errors - Request failed with an error or The connection has timed out](runtime-and-performance/im-2420.md)
- [Compilation error when publishing a consumer of an extension](runtime-and-performance/im-2515.md): Unable to add/update Extension methods in Service Studio, Compilation error, Compilation error…
- [Custom URL conflict with producer module name](runtime-and-performance/im-3320.md): Navigating to page/screen with Custom URL leads to a 404 error, 404…
- [Duplicated Site Properties on the Tenant screen in Service Center](runtime-and-performance/im-3182.md): Site Property listed in the wrong Tenant , Duplicated Site Properties displayed…
- [Error consuming WSDL - Invalid WSDL Root element is missing](runtime-and-performance/im-3110.md): Invalid WSDL Root element is missing, Unable to consume SOAP web service…
- [Error executing PubSub jobs, X consecutive connections failed errors being logged in Event Viewer logs](runtime-and-performance/im-297.md): Error executing PubSub jobs error being logged, Cache invalidation service not working,…
- [Error message - The application is currently being published. Please wait for the current publication to finish before starting a new one](runtime-and-performance/im-3299.md)
- [Feedback Messages are not keyboard accessible](runtime-and-performance/im-1742.md)
- [Incident Models](../both/runtime-and-performance/im.md)
- [Incident Models OutSystems 11](runtime-and-performance/im-o11.md)
- [List with pagination with repeated entries in multiple pages](runtime-and-performance/im-2857.md): Aggregates with different StartIndex and MaxRecords returning same record(s) in different pages,…
- [Numerous records of OMLProcessor logs](runtime-and-performance/im-2944.md): Rapid decrease of database free storage space, Flooding of OMLProcessor logs
- [Publish error - Internal Error: Object not found](runtime-and-performance/im-2412.md): Deployment failed due to Internal Error: Object not found, Internal Error: Object…
- [There is a licensing error in the Service Center as follows: Your license is invalid because the clock of your Platform Server has (or had) a time lag for the right date and time](runtime-and-performance/im-1748.md)
- [Unable to delete old module versions in Service Center (solution or application tagged module versions)](runtime-and-performance/im-1851.md): Database storage is full, Unable to delete old espace/module versions

## Errors and warnings
- [Application Configuration Warning](runtime-and-performance/application-configuration-warning.md)
- [Debugger Not Started Warning](runtime-and-performance/debugger-not-started-warning.md)
- [Deprecated jQuery Version Warning](runtime-and-performance/deprecated-jquery-version-warning.md)
- [Errors](runtime-and-performance/intro--support-error.md)
- [Internal Error](runtime-and-performance/internal-error.md)
- [Internal Warning](runtime-and-performance/internal-warning.md)
- [Streaming errors](../both/runtime-and-performance/intro.md)

## Debugging toolkit overview
- fx [Application runtime](runtime-and-performance/intro--support-application-runtime.md): Explore troubleshooting tips for OutSystems 11 (O11) applications on browsers, mobile devices,…
- fx [BPT - Automatic Activities Timeout](runtime-and-performance/bpt-automatic-activities-timeout.md): Fix BPT activity timeout
- fx [Debugger does not start in Chrome](runtime-and-performance/debugger-does-not-start.md): Fix debugger Chrome issue
- fx [Debugger in Service Studio is not working](runtime-and-performance/debugger-not-working.md): Fix Chrome debug delay; Fix debugger hang; Fix stopped debug session
- fx [Getting logs for troubleshooting purposes](runtime-and-performance/get-logs.md): Capture HAR file; Log source catalog
- fx [Issues and side effects with Reactive Web and Mobile apps on React 16](runtime-and-performance/try-newer-react-runtime-tp.md): React 16 known issues; React 16 preview prereqs; React 16 runtime side effects
- fx [Network HAR file](runtime-and-performance/har-file.md): Capture HAR file
- fx [Test the connectivity between OutSystems environments](runtime-and-performance/test-env-connectivity.md): Test environment connectivity
- hw [Advanced Mobile App Troubleshooting Using Chrome](runtime-and-performance/advanced-mobile-app-troubleshooting-using-chrome.md): Browser-first debugging; Inspect JS architecture; View local storage data
- hw [Breakpoints](runtime-and-performance/breakpoints.md): Learn how to manage breakpoints in OutSystems 11 (O11) for effective debugging…
- hw [Debugger Tab Reference](runtime-and-performance/debugger-ui-reference.md): Inspect debugger context; Use debugger toolbar; Use scope tabs
- hw [Debugging and troubleshooting mobile and reactive web apps](runtime-and-performance/intro--product-troubleshoot-debugging-mobile.md): Debugging toolkit overview
- hw [Debugging apps](runtime-and-performance/intro--product-debugging-apps.md): Browser-first debugging; Debug routing issues
- hw [Debugging Producer Modules](runtime-and-performance/debug-producer-modules.md): Debug producer modules
- hw [Enable analytics for an environment](runtime-and-performance/enable-analytics-for-an-environment.md): Analytics data retention; Enable environment analytics
- hw [Extending your toolbox](runtime-and-performance/extended-toolkit.md): Explore advanced debugging and inspection techniques for mobile and web applications using…
- hw [Log Information in Action Flows](runtime-and-performance/log-information-in-action-flows.md)
- hw [Suggested standard toolkit](runtime-and-performance/standard-toolkit.md): Browser-first debugging; Service Center logs
- hw [Threads](runtime-and-performance/threads.md): Server thread control; Thread debug behavior
- hw [Watches](runtime-and-performance/watches.md): Manage watches
- ab [Audit Trail](runtime-and-performance/audit-trails.md): Audit trail architecture
- ab [Improving performance with distributed caching](runtime-and-performance/improving-performance-distributed-caching.md): Distributed caching in OutSystems 11 (O11): cache-aside and background data push patterns,…
- ab [Monitor Usage with Audit Logs](runtime-and-performance/monitor-usage-with-audit-logs.md): Audit log retention; View LifeTime audit logs

## APM destination configuration
- hw [Configuring the log streaming service in LifeTime](runtime-and-performance/lifetime-streaming.md): Configure LifeTime log streaming
- hw [Set up the OpenTelemetry Collector](runtime-and-performance/configure-collector.md): Learn how to set up the OpenTelemetry Collector for APM tools with…
- hw [Stream logs to Amazon S3](runtime-and-performance/amazon-s3.md): Learn how to stream logs from OutSystems 11 (O11) to Amazon S3…
- hw [Stream logs to Datadog](runtime-and-performance/datadog.md): Datadog log streaming
- hw [Stream logs to Dynatrace](runtime-and-performance/dynatrace.md): This article details how to configure log streaming from OutSystems 11 (O11)…
- hw [Stream logs to Elastic](runtime-and-performance/elastic.md): Configure LifeTime log streaming
- hw [Stream logs to New Relic](runtime-and-performance/new-relic.md): New Relic log streaming
- hw [Stream logs to Splunk](runtime-and-performance/splunk.md): Configure Splunk streaming
- hw [Streaming log data](runtime-and-performance/process.md): Configure LifeTime log streaming; Cloud log streaming; Set up OpenTelemetry Collector
- ab [Introduction to log streaming](runtime-and-performance/intro--product-log-streaming.md): Log streaming prerequisites; Cloud log streaming
- ab [Logged data fields](runtime-and-performance/detailed-log-map.md): OpenTelemetry field mapping

## App Feedback
- fx [SLOWSQL log messages](runtime-and-performance/slowsql.md): Measure true query elapsed time; SLOWSQL duration behavior; SLOWSQL log messages
- hw [Enable user feedback for apps](runtime-and-performance/user-feedback-enable.md): Enable app feedback
- hw [Handle the submitted feedback](runtime-and-performance/user-feedback-handle.md): App Feedback application lets you review user-submitted feedback, open the affected screen…
- hw [How to create alerts based on monitoring thresholds](runtime-and-performance/create-alerts.md): Create ITSM tickets from alerts; Define alert thresholds; Gather monitoring data
- hw [Send feedback in mobile apps](runtime-and-performance/user-feedback-send-mobile.md): Send mobile app feedback
- hw [Send feedback in web apps](runtime-and-performance/user-feedback-send-web.md): Send web app feedback
- hw [Trace executed queries back to your OutSystems applications](runtime-and-performance/trace-executed-queries.md): Trace query origin
- ab [Gather user feedback](runtime-and-performance/intro--product-app-feedback.md): App feedback integration; App feedback overview
- ab [PerformanceMonitoring API](runtime-and-performance/performancemonitoring-api.md)
- ab [The APDEX Performance Score](runtime-and-performance/the-apdex-performance-score.md): APDEX score explained

## Log source catalog
- fx [Information logged by OutSystems Platform](runtime-and-performance/information-logged.md): O11 Windows Event logs
- fx [Java server logs](runtime-and-performance/java-logs.md): Obtain Java logs
- fx [LifeTime reports](runtime-and-performance/lifetime-logs.md): LifeTime infrastructure report; LifeTime staging report; LifeTime user permissions report
- fx [OSDiagTool - OutSystems Support Diagnostics Tool](runtime-and-performance/os-diag-tool.md): Use OSDiagTool
- fx [Service Center logs](runtime-and-performance/service-center-logs.md): Export SC logs
- fx [Windows Event Viewer logs](runtime-and-performance/event-viewer-logs.md): Export Windows event logs
- hw [How to Get the Setup Logs of OutSystems on Microsoft Azure](runtime-and-performance/getting-setup-logs.md): Retrieve Azure logs

## Fix ViewState decrypt error
- fx [Maximum number of open cursors exceeded in a session](runtime-and-performance/oracle-open-cursors.md): Fix open cursors error
- fx [ORA-00054 error when deploying an OutSystems app](runtime-and-performance/resource-nowait-specified.md): Fix ORA-00054 error
- fx [Timeouts under the hood](runtime-and-performance/timeouts-under-hood.md): Diagnose timeout errors; Email render timeout; Service Action timeout
- fx [Troubleshooting Error Deserializing ViewState - Cannot decrypt the content](runtime-and-performance/cannot-decrypt.md): Fix ViewState decrypt error
- fx [Troubleshooting HTTP 502 bad gateway](runtime-and-performance/troubleshoot-502.md): Diagnose HTTP 502 errors
- hw [Installing the OutSystems on a FIPS compliant system](runtime-and-performance/installing-platform-fips-compliant.md): Resolve FIPS crypto error

## Built-in monitoring tools
- hw [Analyze the Logs of Exceptions](runtime-and-performance/analyze-logs.md): Analyze exception logs
- hw [Use cases for monitoring OutSystems apps](runtime-and-performance/use-cases.md): Built-in monitoring tools; PerformanceMonitoring API
- ab [Monitoring and troubleshooting apps](runtime-and-performance/intro--product-monitor-and-troubleshoot.md): Built-in monitoring tools; Cloud monitoring split; Extend monitoring tools
- ab [Using the CentralizedPlatformLogs extension to access separated logs](runtime-and-performance/centralized-platform-logs-extension.md): Log access limits; PlatformLogs migration; Separated log access

## LifeTime analytics
- hw [How to enable performance analytics for Reactive and Mobile apps](runtime-and-performance/lifetime-analytics-reactive-apps-enable.md): LifeTime Analytics sampling; Enable performance analytics
- hw [Performance Analytics for Reactive and Mobile apps](runtime-and-performance/lifetime-analytics-reactive-apps-overview.md): LifeTime Analytics sampling; App performance analytics; Enable performance analytics
- hw [Troubleshoot the Performance of an Application](runtime-and-performance/troubleshoot-the-performance-of-an-application.md): LifeTime analytics
- ab [How Application Performance Is Measured](runtime-and-performance/how-application-performance-is-measured.md): LifeTime analytics; PerformanceMonitoring API

## Troubleshooting overview
- fx [Application lifecycle](runtime-and-performance/intro--support-application-lifecycle.md): Troubleshooting overview
- fx [Timeout while downloading resources](runtime-and-performance/ota-timeout-downloading.md): Fix OTA download timeout
- ab [Troubleshoot OutSystems cache invalidation service](runtime-and-performance/manage-troubleshoot.md): RabbitMQ service issues; RabbitMQ startup issues; RabbitMQ upgrade issues

## More pages
- ab [Performance Top 10 Rules](runtime-and-performance/performance-top-10-rules.md): Performance optimization rules covering entity indexing, query tuning, screen preparation, and data…
