---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/security_findings/screen_aggregates_exposing_system_entities_accessible_by_anyone/"}]
---

# Screen Aggregates exposing system entities accessible by anyone

A Screen Aggregate exposes System Entity data on a screen accessible by anyone.

## Impact

If anyone can access the screen, any end user, including users who aren't logged in, can access sensitive system data (for example, user data).

## Why is this happening?

The configuration allows the screen to be accessible by **Everyone**.

## How to fix

Remove the exposed information or set the authorization to **Authenticated users**.

For more information, refer to the [best practice to protect your screens using roles](../screens-blocks-and-events/best-practices-screens.md#roles).
