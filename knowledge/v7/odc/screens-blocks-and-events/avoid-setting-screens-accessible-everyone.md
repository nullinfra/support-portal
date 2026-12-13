---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/security_findings/avoid_setting_screens_as_accessible_by_everyone/"}]
---

# Avoid setting screens as accessible by everyone

## Impact

The default authorization for screens is accessible only by authenticated users. When you change it to be accessible by **Everyone**, any end-user can log in.

This finding only applies to screens whose names don't contain any of the following words (case insensitive):

* login
* invalidpermissions
* nopermission
* internalerror
* splash
* recoverpasswordreset
* recoverpasswordrequest

## Why is this happening?

The screen authorization is accessible to **Everyone**.

## How to fix

Set screens to be accessible by **Authenticated Users** unless you prefer to make them public to everyone. In that case, set them to **Everyone**.

For more information, refer to the [best practice to protect your screens using roles](best-practices-screens.md#roles).
