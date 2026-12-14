---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/performance_analytics_for_reactive_and_mobile_apps/"}]
---

# Performance Analytics for Reactive and Mobile apps

The standard feature requires LifeTime 11.35.0 or later and Platform Server 11.43.0 or later. For default monitoring, upgrades and earlier Technical Preview installations, check [environment analytics](enable-analytics-for-an-environment.md).

You can monitor your Reactive and Mobile apps using performance analytics in LifeTime to understand server-side bottlenecks, client-side performance, and infrastructure impact. This allows you to compare metrics across all your app types in a single interface to identify patterns.

## What you can monitor

With performance analytics you can monitor and analyze the following:

* **Real-time performance data:** Latency and error rates for your app screens and services

* **Client-side and server-side metrics:** Track both client-side actions and server-side request performance

* **Screen loading behavior:** Understand the actual timing from screen initialization to readiness, accounting for parallel requests

* **Historical trends:** Track performance over time to detect degradation early

## How single-page architecture affects your metrics

Reactive and Mobile apps use a single-page application (SPA) architecture, which affects how performance analytics measures and interprets your app's performance:

* **Traditional page navigation:** Reactive and Mobile apps don't use traditional page navigation. Instead, screen updates happen dynamically in the browser, with performance measured from `OnInitialize` (when the screen starts loading) to `OnReady` (when the screen is ready for interaction).

* **Parallel server requests:** When a screen loads, multiple requests (such as aggregates and data actions) run simultaneously. Screen load time is determined by the longest-running request, not the sum of all requests.

* **Error rate measures server-side failures only:** Metrics only capture server-side activity, not client-side exceptions. If error rate is 0% but users report failures, your app is likely handling errors client-side.

* **Head-sampling is automatic:** Performance analytics automatically samples 20% of requests by default to maintain system performance. Sampling adjusts based on your LifeTime environment load. You can adjust the sampling rate if you need more or less data detail.

## Next steps

To start monitoring your Reactive and Mobile apps, follow [How to enable Performance Analytics for Reactive and Mobile apps](lifetime-analytics-reactive-apps-enable.md).

## Related resources

* [The APDEX Performance Score](the-apdex-performance-score.md): Learn how OutSystems measures and interprets performance metrics.
