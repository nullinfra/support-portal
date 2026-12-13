---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/refactor_anonymous_and_registered_roles/"}]
---

# Refactor anonymous and registered roles

You can use [roles](../identity-users-security/intro--product-user-roles.md) to restrict or allow end users to access specific screens and operations of your application. O11 provides the [anonymous and registered](../identity-users-security/intro--product-user-roles.md#system-roles-and-custom-roles) system role to restrict or allow end users to access specific screens and operations of your application. If you use anonymous role in a screen then the screen can be accessed by everyone including users that aren't logged in (non-authenticated users). However, if you use registered role in a screen, only authenticated logged in users can access the screen.

In ODC, you don't have the **anonymous** and **registered** system roles. Hence, you must remove these roles from screens and logic and replace them with the corresponding app roles.
