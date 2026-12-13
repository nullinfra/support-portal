---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/build_errors/os_apps_40047/"}]
---

# OS-APPS-40047

## Error message

`Asset Url path already in use`

The error description has the form:

`There is already another asset using the path '<ApplicationUrlPath>', with key '<OtherApplicationKey>'.`

## Cause

ODC normalizes the app's display name to an internal name that becomes part of the app's URL path. The internal name only allows letters, digits, and underscores. When the display name contains only non-Latin characters, normalization strips every character and the internal name falls back to the default value `Module`. A second app whose display name also normalizes to `Module` collides on the URL path and fails to publish.

## Impact

The publish operation fails for the second and any later apps whose display names normalize to `Module`.

## Recommended action

Include at least one Latin letter in the app's display name so the internal name resolves to a unique value. For an existing app, rename it to a name that includes at least one Latin letter and republish.

## More info

To learn how ODC converts a display name to a URL path, refer to [Application naming and URLs](../odc/architecture-and-quality/app-naming.md).
