---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_gen_40021/"}]
---

# OS-MABS-GEN-40021

## Error message

`Couldn't generate your app. Kotlin version <used_version> isn't compatible with this app. Update it to <minimum_version> or higher.`

## Cause

The Kotlin version isn't compatible with the plugins used in the app. This version is usually defined in the `GradlePluginKotlinVersion` preference in the Extensibility Configurations or in a plugin's specialized hook.

## Impact

Users can't generate the application package.

## Recommended action

* Check if the main module of your app includes the `GradlePluginKotlinVersion` preference in the Extensibility Configurations and replace it with the compatible version.

* Verify if the plugin is modifying the used Kotlin version.

If the problem persists, create a case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-GEN-40021).
