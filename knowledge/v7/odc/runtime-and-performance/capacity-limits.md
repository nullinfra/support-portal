---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/managing_outsystems_platform_and_apps/monitor_odc_resource_capacity/"}]
---

# Monitor ODC resource capacity

This functionality uses the Data platform, which may process data outside your ODC organization region to provide its capabilities. For more information, refer to [Data platform](../architecture-and-quality/intro--odc-platform-architecture.md#data-platform).

ODC allocates resource limits based on your subscription. These capacities define the maximum usage for each resource.

Each stage in ODC can have a [specific capacity size](https://www.outsystems.com/evaluation-guide/scalability/architecture/#capacity-fair-use-limits). For example, the Production stage can consume more resources than the Test stage to ensure consistent performance during higher workloads.

You can use the ODC Portal to track resource consumption, understand current usage, and identify available capacity. Based on this data, you can:

* [Optimize consumption](#optimize): Apply best practices to ensure your assets use only the resources they need, optimizing runtime efficiency.
* Increase capacity: Contact your account team to request additional capacity.

OutSystems recommends actively [monitoring](#monitor) and [optimizing your resource usage](#optimize) to ensure consistent app performance and a seamless user experience. Use the ODC Portal to track resource consumption, understand current usage, and identify available capacity.

## Resource types and capacity limits {#resource-type-capacity-limit}

ODC enforces capacity limits per resource type. These limits apply at the stage level and define how much of each resource your subscription can use:

* **Compute instances (CI)**: The total number of [container instances](../architecture-and-quality/intro--odc-app-architecture.md#containers) available for all apps, agents, workflows, and timers within a stage. They define the pool size of containers that running apps and agents can allocate or release as needed.
* **Custom code execution duration**: Custom code execution duration is the time taken to run [custom code](../integrations/intro--odc-external-logic.md) from start to completion. The daily custom code execution duration is the total execution time of all custom code runs in a day.
* **Database compute**: The amount of compute resources (memory and CPU) allocated to the database that's shared across all assets in a given stage.
* **Database storage**: The storage capacity allocated to the database, shared across all assets in a stage.
* **[Analytics stream](stream-app-analytics-overview.md)**: Monthly limit on logs, traces, and metrics streaming across all stages.

### Runtime behavior and scaling

ODC optimizes resource usage with [automatic scaling](../architecture-and-quality/intro--odc-platform-architecture.md#runtime-cluster):

* **Development stage apps and agents** allocate one CI each and don't scale out. If idle, they automatically scale to zero, freeing compute capacity. When reactivated, they incur a cold start, causing slight latency on first access.
* **Non-production stages apps and agents** automatically scale up by adding CIs as demand increases, and scale down by removing instances as demand decreases. However, unlike in the development stage, they don't scale to zero—even when idle. At least 1 CI remains allocated to ensure availability.
* **Production stage apps and agents** share the scaling behavior of non-production stages, but in subscriptions with high availability consume a minimum of 2 CIs to increase availability.
* **Workflows and timers** on all stages consume CIs only while executing. Once they're finished executing the logic, they scale to zero immediately and don't incur cold-start delays. Multiple active instances of the **same** workflow revision share a single CI. However, if active instances belong to **different** revisions, each revision consumes a separate CI.

## Monitoring resource consumption {#monitor}

ODC Portal helps you track resource usage trends to help you ensure that your apps maintain high performance and responsiveness during traffic spikes.

The [subscription dashboard](../outsystems-cloud/subscription-console.md) provides an overview of the subscribed and consumed resource limits. Select a specific resource to view each stage's resource allocation and usage details. Each stage provides additional insights into resource usage over time with the following metrics:

* Max: The highest recorded resource usage during the period.
* P95: The usage level that 95% of data points fall below, with only the top 5% exceeding this value.
* P90: The usage level that 90% of data points fall below, with only the top 10% exceeding this value.

P90 and P95 focus on sustained high usage levels while ignoring occasional spikes.

 You can analyze resource consumption in two formats:

* Graph Shows trends in resource usage over time up to the last month.
* Table: Displays compute instance consumption by different assets up to the last month.

For example, if you are using 12 out of 20 CIs, the tabular view breaks down consumption by asset:

* Order status app consumes 6 CIs.
    * Daily refresh and Reset sample data timers consume 2 CIs each.
    * Order status app consumes 2 CIs.
* Sample ordering app consumes 2 CIs
* Order status monitoring app consumes 2 CIs
* Order workflow consumes 2 CIs.

You can analyze **database compute** and **storage** using the usage graph. However, a tabular view is not available for these metrics.

### Resource consumption notifications

ODC records resource usage over a seven day rolling period and uses P95 (95th percentile) to determine typical resource consumption. For example, if the compute instances limit is 16 CIs and the P95 usage remains at 14 or higher CIs, you may need to scale up your resources to prevent performance issues during peak loads.

If your usage consistently exceeds the limit over this period, ODC provides notifications in Portal to help you manage usage effectively.

Updates to resource capacity status may take time to appear in the portal, as calculations are based on P95 consumption over the last seven days. ODC displays only one error or warning at a time, prioritizing errors over warnings. Once you resolve the displayed issue, the next applicable warning or error appears if the condition still applies.

The dashboard prioritizes displaying stages with warnings or errors first rather than always showing the production stage.

ODC alerts you when resource consumption approaches or exceeds limits:

* Warning: Displayed when you consistently use 80% or more of your resource capacity for a period of 7 days.
* Error: Displayed when you reach 100% of your resource capacity for a period of 7 days, which may impact app performance and deployment.

For example, if you have reached the limit for the number of CIs, ODC displays an error notification and logs details about assets deployment failure.

## Optimize consumption {#optimize}

To ensure your assets don't consume more resources than necessary, it's important to take the most out of the subscribed resources. Make sure to:

* Apply OutSystems best practices such as [Best practices for data management](../data/intro--odc-data-best-practices.md) and [Best practices for logic](../logic/best-practices-logic.md).
* Monitor [Code quality](../architecture-and-quality/managing-tech-debt.md) to prevent common performance pitfalls.
* Leverage [ODC analytics](app-health.md) to identify performance improvements.
* Use [ODC logs and traces](monitor-apps.md) to identify and troubleshoot performance issues.
* Remove unused assets by [deleting assets](../deployment-and-lifetime/intro--odc-deleting-apps.md) that are no longer needed or [undeploying assets](../deployment-and-lifetime/deploy-apps.md#undeploy-assets) from stages where they're not required.

## What happens when you exceed a resource limit {#limits}

When approaching or surpassing capacity limits, the following issues may occur:

* Compute instances: If you reach the CIs limit, you may not be able to:
    * Publish new apps and agents
    * Update existing ones with new revisions
    * Run workflows and timers
    * Scale apps
* Custom code execution duration: Calls to custom code libraries can cause errors and fail until the next day. This can lead to runtime errors in consumers.
* Database compute and database storage: Apps and agents can experience performance issues, such as slower response times or timeout errors when accessing the database if there is insufficient capacity to accommodate all of the requests.
* Analytics stream: You are warned when your organization's volume of streamed data is approaching the capacity limit.

When resource consumption is at its limit and actions that consume further resources are performed (like publishing a new app, for example), ODC displays an error. You may see these errors in ODC Studio when publishing, in ODC Portal when deploying to the next stage, or when manually running a timer. Other errors may also show at app runtime. These errors are also recorded in the [ODC logs](monitor-apps.md#logs).

[Automatic patching](../identity-users-security/security--odc-security.md#vulnerability-patching) of applications will cause a rolling update and temporary increased compute instance consumption. This process is exempt from compute instance limits.
