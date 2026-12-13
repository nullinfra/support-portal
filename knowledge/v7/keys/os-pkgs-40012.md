---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/package_manager_service/os_pkgs_40012/"}]
---

# OS-PKGS-40012

## Error message

`A value for 'status' must be provided to get the list of installations.`

## Cause

When requesting the list of installations a status must be provided in the query parameters for example:

status=Finished

## Impact

Unable to retrieve list of installations.

## Recommended action

Please make sure that a 'status' value is being sent in the request.
Example:

status=Finished
