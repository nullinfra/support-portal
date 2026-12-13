---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_prj_40001/"}]
---

# OS-MABS-PRJ-40001

## Error message

`Branding image for <Screen> must be 1024x1024 pixels, but is <Actual>.`

## Cause

This error occurs when a branding image configured for the splash screen doesn't have the required 1024x1024 pixel dimensions.

## Impact

The app package can't be generated.

## Recommended action

Resize the branding image to exactly 1024x1024 pixels and update your app's splash screen configuration in app properties to point to the corrected image. Regenerate your app again.

For more information about customizing splash screens, refer to [Customize the splash screen](https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/mobile_apps/customize_the_splash_screen/).

If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-PRJ-40001).
