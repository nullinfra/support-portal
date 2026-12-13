---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/warnings/incomplete_upgrade_warning/"}]
---

# Incomplete upgrade warning

Message
: Incomplete Upgrade Module `<module>` was deployed with an old OutSystems Platform Server version. Please publish `<module>` to fix it.

Cause
: After a Platform Server upgrade, you're publishing a module in Service Studio that consume other modules that weren't upgraded yet to the new version.

Recommendation
: Make sure that after upgrading the Platform Server, you [upgrade your apps](https://success.outsystems.com/Support/Enterprise_Customers/Upgrading/01_Upgrade_OutSystems_Platform#Step_3._Upgrade_applications_to_the_new_version) before proceeding with further development.
