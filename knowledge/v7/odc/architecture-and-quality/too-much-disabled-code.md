---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/maintainability_findings/too_much_disabled_code/"}]
---

# Too much disabled code

An app containing too much disabled code.

## Impact

Keeping a large amount of disabled code creates clutter and makes it difficult to read. It also increases maintenance costs and wastes time, as people tend to interpret disabled code to better understand its relevance.

## Why is this happening?

Too much disabled code results from deactivating code sections but not removing them.

## How to fix

Remove the code if you have disabled it for a while or if the app is in production and behaves correctly.
