---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/outsystems_language_and_elements/system_actions/authentication_system_actions/"}]
---

# Authentication system actions

Authentication actions for built-in and/or external identity providers.

## Actions

### `Login`

#### Client action

Performs a login in to the built-in identity provider using a username and password.
After logging in, the user session remains active based on the configured [session duration settings](configure-user-session.md). By default, the session timeout is 12 hours.
User profile information is synchronized to the [User entity](user.md#user-1) before this action is finished. Throws an exception if the built-in identity provider is disabled for the current app.

#### Inputs

**Username**
: Type: Text. Mandatory.
    Name of the user logging in.

**Password**
: Type: Text. Mandatory.
    Password of the user logging in.

#### Outputs

**UserLoginResult**
: Type: Structure.
    Result of the user login action. Returns a user identifier if the user was successfully logged in. Returns a failure reason if unsuccessful.

### `GetExternalLoginURL`

#### Client action

You must first add this action due to a temporary technical limitation. Navigate to the **Add public elements** icon on the top toolbar of ODC Studio or use the **Ctrl+Q** shortcut. Search for the action, select it, and click **Add**.

Returns the URL to which the user should be redirected in order to login in an external provider.

#### Inputs

**ReturnToURL**
: Type: Text.
    URL called after the authentication process. The provider will redirect users to this URL after a successful login.

**IdentityProvider**
: Type: Text.
    Identity provider where the user will log in. Defined as the provider name in ODC Portal.

#### Outputs

**ExternalLoginURL**
: Type: Text.
    The redirect to redirect the user to for the login.

You can learn about how to use this action in your apps [here](apps.md).

### `Logout`

#### Client action

Logs out the user from the built-in identity provider.

### `GetExternalLogoutURL`

#### Client action

You must first add this action due to a temporary technical limitation. Navigate to the **Add public elements** icon on the top toolbar of ODC Studio or use the **Ctrl+Q** shortcut. Search for the action, select it, and click **Add**.

Returns the URL where the user can log out of an external identity provider, if one is configured, or "" otherwise.

ReturnToURL is the URL that the user will be redirected to after a successful logout.
If an IdentityProvider is configured for the current app and the user is currently logged in, the provider's logout URL is returned. Use a RedirectToURL node in your flow, after the action, to redirect the user to this URL to complete the logout.

Throws an exception if no external identity provider is configured for the current app or if the user is not currently logged in with an external provider.

#### Inputs

**ReturnToURL**
: Type: Text.
    URL called after the logout process. The provider will redirect users to this URL after a successful logout.

#### Outputs

**ExternalLogoutURL**
: Type: Text.
    Value of the URL where the user can log out of an external provider, if one is configured, or "" otherwise. Use a RedirectToURL node in your flow, after the action, to redirect the user to this URL.

## Structures

### `UserLoginResult`

#### Attributes

RetryAfterSeconds
: Type: Integer

Success
: Type: Boolean

UserId
: Type: User Identifier

UserLoginFailureReason
: Type: UserLoginFailureReason
