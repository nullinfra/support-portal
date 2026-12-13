---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/package_manager_service/os_pkgs_40008/"}]
---

# OS-PKGS-40008

## Error message

`Another version for <package> is already installed.`

## Cause

There is another version already installed for the requested package.
And the request didn't contain the instruction to replace older version ('replaceApplicationVersion').

## Impact

Unable to install the selected package.

## Recommended action

The request must specify that older versions should be replaced.
The field 'replaceApplicationVersion' needs to be set to 'true'.
