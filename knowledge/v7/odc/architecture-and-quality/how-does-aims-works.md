---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/setting_up_code_quality/"}]
---

# Setting up Code quality

To get started with **Code quality** in ODC, you must first activate it in your organization. Once activated, **Code quality** analyzes your code for patterns related to performance, architecture, maintainability, and security.

Code quality uses the Data platform, which may process data outside your ODC organization region to provide its capabilities. For more information, refer to [Data platform](intro--odc-platform-architecture.md#data-platform).

## Prerequisites

To activate **Code quality**, you must have the **View Code Quality findings** permission.

## Activating Code quality

To activate **Code quality**, follow these steps:

1. In the Portal, go to **Analyze** > **Code quality**.

1. Click **Activate code quality**.

Code quality is activated and begins analyzing your apps. The initial analysis may take several minutes, depending on the number and size of your apps. Once complete, you can view the results on the Code quality dashboard. For more information about the **Code quality** dashboard, refer to [Working with Code quality](working-with-code-quality.md).

## Known limitations

* **App analysis frequency.** App analysis runs every 12 hours. After performing a 1CP (1-Click Publish), you must wait until the next scheduled analysis to view the updated findings in the **Code quality** Console.
* **Availability of resolved findings.** Resolved findings are retained in the Code Quality Console for up to 90 days. After this period, they are no longer available.
* **Detection of new code patterns**. Newly introduced code patterns aren't detected retroactively for existing apps. To detect these patterns, perform a 1-Click Publish on the respective app.

## Known issues

* **Flow visualization rendering**. Flow visualization may fail to render findings that are older than 90 days in the console. To resolve this issue, perform a 1-Click Publish on the affected apps.

## Related resources

* [Working with Code quality](working-with-code-quality.md)

* [Getting started with Code quality as a technical lead](getting-started-aims-tl.md)

* [Getting started with Code quality as a developer](getting-started-aims-dev.md)
