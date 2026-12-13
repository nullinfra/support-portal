---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/align_persistent_login_timeout/"}]
---

# Align persistent login timeout

In ODC’s [authorization mechanism](https://www.outsystems.com/tk/redirect?g=5f50a67f-d8c9-444a-9615-090062255870), access tokens have a maximum lifespan of 12 hours. Thus, the session timeout in ODC is set to 12 hours and is not customizable. This 12-hour limit enhances security by regularly re-authenticating users, reducing the window of opportunity for unauthorized access.

In O11, Reactive Web and Mobile apps have a default [persistent login](../identity-users-security/persistent-login.md) session duration of 30 days. This duration is customizable. However, note that increasing the persistent login session duration can reduce security.

## Recommendations

If your O11 Reactive Web and Mobile apps have a persistent login duration different than 12 hours, consider aligning that duration to the ODC's 12-hour limit to ensure compatibility and a smooth transition to ODC. This is especially important if you plan to have single sign-on (SSO) between ODC and O11 apps.

Make this change in a non-production O11 environment and test your apps to ensure they work as expected. Aligning session timeout behavior with ODC's 12-hour limit will help identify and address any potential app logic adjustments needed for a shorter session. If everything works as expected, propagate that change into the O11 production environment and validate it in production before converting to ODC.
