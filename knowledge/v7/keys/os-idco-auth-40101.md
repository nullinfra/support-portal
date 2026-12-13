---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/support/errors/authentication_and_authorization_errors/os_idco_auth_40101/"}]
---

# OS-IDCO-AUTH-40101

## Error message

`There was an unexpected error authenticating you. Try again. If the problem continues, contact your administrator. Displayed alongside the error code "OS-IDCO-AUTH-40101."`

## Cause

The user's account status in ODC is set to inactive.

## Impact

The user is unable to authenticate and log in to the app.

## Recommended action

This error can be resolved in the following ways:

* **In ODC Portal**: Navigate to **Management > Users**, search for the specific user, click the three dots, and select **Activate User** from the drop-down menu to restore the user’s authentication capabilities.

* **Using APIs**: Use the [ODC user management APIs](https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_apis/api_references/user_and_access_management_api/) to programmatically update the user's status to active.
