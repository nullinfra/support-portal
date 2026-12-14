---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/performance_analytics_for_reactive_and_mobile_apps/how_to_enable_performance_analytics_for_reactive_and_mobile_apps/"}]
---

# How to enable performance analytics for Reactive and Mobile apps

## Current setup

From LifeTime 11.35.0 with Platform Server 11.43.0 or later, use [environment analytics](enable-analytics-for-an-environment.md). An infrastructure administrator enables analytics for the environment. Monitoring includes Reactive Web and Mobile apps by default, except for paused apps or settings preserved from the preview.

Check the app under LifeTime > Analytics > Configuration. Select Resume Monitoring only for a disabled app that you want to monitor. In the target Service Center, open Administration > Environment Configuration and select Save and Apply Settings to the Factory. Deploy or republish each monitored Reactive Web or Mobile app after applying settings, including after an upgrade from the preview.

## Existing Technical Preview installations

The earlier preview was available in LifeTime 11.31.0 through 11.34.x with Platform Server 11.43.0 or higher. Check versions and preview status before using this procedure. In the preview, the infrastructure administrator can check the Analytics for Reactive Web applications switch under Environments > target environment > Options > Technical Preview > Analytics Features. Environment analytics must also be enabled. Preview apps initially have monitoring disabled. Use Resume Monitoring for the desired apps in LifeTime > Analytics > Configuration and deploy or republish them.

## Check for data

In LifeTime > Analytics select the environment and look for recent app latency or error rates. Allow about 15 minutes for synchronization. After 30 minutes without data, check deployment, traffic, versions, monitoring status, settings and whether the app was republished.

## Request sampling

By default, LifeTime Analytics uses head-sampling to collect 20% of requests, selected randomly across your app requests. This sampling model is tied to LifeTime environment performance and helps mitigate the potential impact on overall data processing and storage performance. If you need to adjust this, refer to [Adjust request sampling](#adjust-request-sampling).

### Adjust request sampling

Consider your app's traffic volume. Low-volume apps may benefit from a higher sampling rate for more comprehensive data, while high-volume apps can use a lower rate to reduce storage and processing overhead. You configure the sampling parameter per app, allowing you to fine-tune data collection to match your performance and storage requirements.

To change the request sampling rate:

1. Go to Factory Configuration on the environment where the app is running.

1. Access the app's **Frontend Module**.

1. Find the `PerformanceMonitoringReactiveSampleRate` parameter.

1. Modify the value to your desired sampling rate as a percentage.

1. Republish the app in the environment.

## Next steps

Now that monitoring is enabled:

* **Connect to Code Quality:** Refer to [Connect performance analytics to code quality](../architecture-and-quality/lifetime-analytics-reactive-apps-cq.md) to integrate your performance data with Code Quality and analyze code patterns related to performance issues.

## Related resources

For more information about monitoring and troubleshooting, refer to the following:

* [Performance analytics for Reactive and Mobile apps](lifetime-analytics-reactive-apps-overview.md):
  Understand performance monitoring for Reactive and Mobile apps.

* [Factory Configuration](../self-managed-infrastructure/factory-config.md): Configure application parameters, including request sampling rates.
