---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/package_manager_service/os_pkgs_40014/"}]
---

# OS-PKGS-40014

## Error message

`The value specified for 'installationKey': '<installKey>' is not in the correct GUID format.`

## Cause

Requesting the status or the messages of an installation, requires a valid GUID format for the installation key.

## Impact

Unable to retrieve installation status.

## Recommended action

Please make sure that the installation contains the correct format.
