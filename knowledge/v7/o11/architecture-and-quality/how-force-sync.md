---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/manage_technical_debt/how_to_request_a_synchronization/"}]
---

# How to request a synchronization

AI Mentor Studio is now Code Quality.

Synchronization of data between the Code Quality LifeTime probe and the Code Quality SaaS occurs every 12 hours, but you may also request unscheduled synchronizations.

There's a daily limit to the number of unscheduled synchronization requests that Code Quality can process for each infrastructure. You can request up to 5 unscheduled synchronizations after each scheduled synchronization.

To request an unscheduled synchronization, follow these steps:

1. Go to the Code Quality LifeTime plugin (`https://<lifetime_environment>/CodeQualityProbe/`) and select **Monitor**.

1. Select **Request Synchronization**.

After these steps, the synchronization request enters the **Outbound Queue** as **SyncRequest**.

Select **Refresh** to update the queues and check changes to the status of **SyncRequest**.
