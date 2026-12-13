---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/errors/invalid_username_or_password_error/"}]
---

# Invalid Username or Password Error

The `Invalid (<property name>)` error is issued in the following situation:

* `(<property name>) cannot have more than 128 characters`

    `<property name>` is either the Username or the Password property in the Basic Authentication group of the REST API properties. These cannot be longer than 128 characters.

    Change the username or password or consider using other type of authentication.
