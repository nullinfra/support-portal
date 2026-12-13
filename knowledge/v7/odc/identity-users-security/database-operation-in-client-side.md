---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/monitoring_and_troubleshooting_apps/manage_technical_debt_in_odc/security_findings/database_operation_in_the_client_side_logic_of_a_screen/"}]
---

# Database operation in the client-side logic of a screen

This finding flags a create, update, or delete operation that runs directly from the screen's client-side logic without going through a server action first. This means data goes straight from the client to the database without any server-side validation.

Local storage entity actions are out of scope. Using them in client actions is the standard pattern for offline apps.

## Impact

A malicious user, even an authenticated one, can:

* Change data before it reaches the database
* Tamper with attributes the UI never exposed
* Bypass business rules

Because the entire record travels from the client to the database unvalidated, corrupted or unauthorized changes get written directly to the database.

## Why is this happening?

Your app runs a database operation (create, update, or delete) directly in the client-side logic instead of inside a server action.

## How to fix

* Move the database operation into a server action.
* Add validation inside that server action before any data reaches the database.
* Validate the logged-in user's permissions in that server action using `Check<ROLENAME>Role()` and `GetUserId()` before the write.
* Treat all inputs to that server action as untrusted, including record IDs. Because server action calls are reachable over HTTP, any parameter, including IDs, can be tampered with.
* Get the user's ID with GetUserId() executed on the server (never passed as a parameter from the client). Verify that the logged-in user is allowed to operate on that specific record.
* As an extra layer of protection, use a non-guessable identifier (such as a GUID) generated on the server side instead of sequential numbers for sensitive records. This prevents users from guessing valid IDs, but it's not a replacement for the server-side permission check.
