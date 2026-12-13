---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/support/troubleshooting/application_runtime/troubleshooting_over_the_air_upgrades/failed_to_close_database_cannot_be_closed_while_a_transaction_is_in_progress/"}]
---

# Failed to close database cannot be closed while a transaction is in progress

## What are the errors?

``Database <Local_DB_Id> failed to close database cannot be closed while a transaction is in progress.``

## Where is this occurring and what does it mean?

This error occurs when the app tries to close the database connection on window unload (when the app is closed). Sometimes, when this kind of event happens, a transaction may still be happening and this error occurs.

This error is just informative and its existence should not impact the app. This situation occurs more frequently in apps with complex database logic or high data volumes.

## What is the impact of this error on the mobile application?

No impact on the application is expected.

## How to overcome this issue?

No action necessary.
