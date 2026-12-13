---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/authentication_and_authorization_errors/os_idco_conf_40002/"}]
---

# OS-IDCO-CONF-40002

## Error message

`There was an unexpected error authenticating you. Try again. If the problem continues, contact your administrator. Displayed alongside the error code "OS-IDCO-CONF-40002."`

## Cause

This error occurs when an end user attempts to log in via an external IdP, but the system encounters a data conflict. Specifically, the system tries to update a profile with an email address that is already associated with a different existing user profile from another IdP.

## Impact

The user is blocked from logging in and cannot access the app.

## Recommended Action

To resolve this error, you should:

* **Remove Conflicts**: Identify and delete the redundant or conflicting user profile in the database (e.g., the duplicate profile created by an initial SAML login attempt).

* **Retry Login**: Once the duplicate is removed, the user should retry the login process; the system should then correctly update the intended profile.

* **Audit IdP Configuration**: Review the Idp configurations to determine how account linking is managed when duplicate emails are encountered across different IdPs.
