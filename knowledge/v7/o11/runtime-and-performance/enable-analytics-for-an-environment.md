---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/enable_analytics_for_an_environment/"}]
---

# Enable analytics for an environment

LifeTime Analytics collects end-user performance metrics in Production by default. Administrators can enable collection in other environments. Check the target environment and app type before choosing a procedure. LifeTime Analytics and Service Center daily activity reports show different metrics.

## Choose the applicable release

* Traditional Web uses environment analytics. The Reactive Web and Mobile version requirements and republish step do not apply.
* For Reactive Web and Mobile, check both LifeTime and the target environment's Platform Server version. The standard feature requires LifeTime 11.35.0 or later and Platform Server 11.43.0 or later. These apps are monitored by default in enabled environments unless paused or a previous preview configuration was retained.
* The earlier [Technical Preview](lifetime-analytics-reactive-apps-enable.md) was available from LifeTime 11.31.0 with Platform Server 11.43.0 or later. Existing preview installations can continue using it. Upgrading preserves monitoring choices. Apply settings and republish monitored Reactive Web and Mobile apps after the upgrade.

## Enable and verify analytics

1. As an infrastructure administrator, open LifeTime > Analytics > Configuration and enable the target environment if necessary.
2. Check the app's monitoring status there. Use Resume Monitoring only if the desired app appears under Apps with Monitoring Disabled.
3. Open the environment from LifeTime > Environments. In Service Center go to Administration > Environment Configuration and choose Save and Apply Settings to the Factory.
4. For Reactive Web and Mobile, deploy or republish each monitored app in that environment after applying the settings.
5. In LifeTime > Analytics select the environment and look for the app's latency and error rates. Synchronization normally runs every 15 minutes. If metrics are still missing after 30 minutes, check deployment and user traffic, version requirements, applied settings and any required republish.

## Retention policy

LifeTime Analytics has the capability to hold data only for a specific period (for example, for one month or one year), instead of holding all the data. Data older than the defined period will be purged daily. If you have your own analysis tool, you can use the [Performance Monitoring API](performancemonitoring-api.md) to collect the data from LifeTime Analytics and keep in LifeTime Analytics only the most recent data.

By default, LifeTime Analytics will hold all data, but the data retention period can be adjusted in the "Platform Configurations" Tab of the [Factory Configuration](https://www.outsystems.com/forge/25/) Application.

Once you define a value for the data retention period in Factory Configuration, you will lose all data older than the defined period.

If you want to keep this data archive it in another table in your database before changing the data retention period.
