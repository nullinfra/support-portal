---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/data_management/fetch_data_from_the_database_in_outsystems/query_data_using_aggregates/transactions_in_external_entities/"}]
---

# Transactions in external entities

OutSystems Developer Cloud (ODC) creates separate connections and transactions for each external system. You control transactions for the OutSystems database but not for external systems. Each external entity request is either committed or rolled back. Each request, whether a read or write operation to an external entity, is executed within its own dedicated transaction.

You can use the Exception Handler to

* Catch all database errors using the Database Exception type.

* Rollback or commit transactions only to the OutSystems database.

If an exception is uncaught, ODC rolls back the main transaction. ODC creates a single transaction for the OutSystems database at the start of a request. This means:

* Multiple server calls with read and write operations share the same transaction throughout the flow.

* If the last write operation fails, you can commit or roll back all preceding server actions written to the OutSystems database.

Service actions have their own transactions and behave similarly to external systems. Once a service action ends, its transaction is committed and cannot be rolled back.

To learn more about transactions in data mashup, refer to [Data mashup transactions](../data/transactions-data-mashup.md).

## Scenarios when working with transactions

You can run into following scenarios when working with transactions in external entities,

### ExternalWrite error at Start

ODC aborts the request in the first node and writes nothing using ExternalWrite. You can use an Exception Handler to catch the database exception.

### LocalWrite followed by error during ExternalWrite

LocalWrite is successful, but ExternalWrite fails. You can use an Exception Handler to catch the exception and explicitly roll back the LocalWrite.

If you don't use an Exception Handler, LocalWrite is rolled back automatically.

### Error during second ExternalWrite

The first ExternalWrite is successful, but the second ExternalWrite fails.

You only have control over the internal OutSystems database. You can’t roll back the ExternalWrite, as it was already committed. You can use an Exception Handler to catch the database exception. Regarding the ExternalWriteWithError, you can implement the desired logic in an error scenario on the Exception Handler, like log the error, revert the successful ExternalWrite, etc.

### Error in last ExternalWrite

The first ExternalWrite and second LocalWrite are successful, but the last node fails. The local write is rolled back, but the external one is not. You can use an Exception Handler to catch the exception and explicitly roll back the LocalWrite. Regarding the ExternalWriteWithError, you can implement the desired logic in an error scenario on the Exception Handler, like log the error, revert the successful ExternalWrite, etc.

If you don't use an Exception Handler, LocalWrite is rolled back automatically.

### LocalWrite followed by error during second LocalWrite

The first LocalWrite is successful, but the second LocalWrite fails. You can use an Exception Handler to catch the exception and explicitly roll back the LocalWrite.

If you don't use an Exception Handler, LocalWrite is rolled back automatically.

### Error in Last LocalWrite

The first LocalWrite and second ExternalWrite are successful, but the last node fails. The local write is rolled back, but the external one is not. You can use an Exception Handler to catch the exception and explicitly roll back the LocalWrite.

If you don't use an Exception Handler, LocalWrite is rolled back automatically.

## Correct logic output with external entities

The platform applies the transaction behavior described in this page, and you decide whether the logic handles the failure scenarios your requirement has. The following checks are examples, not a complete list.

* The logic doesn't expect a rollback of an external write. Each request to an external entity commits or rolls back in its own transaction.
* The logic that writes to both the OutSystems database and external entities has an Exception Handler that catches the Database Exception, when a failure after an external write needs a response such as logging the error or reverting the external write.
* The Exception Handler rolls back or commits only the OutSystems database transaction.
* Logic that calls a service action doesn't expect to roll back the service action after it ends, because the service action commits its own transaction.
* A flow without an Exception Handler relies on ODC to roll back the OutSystems database writes of the main transaction when an exception isn't caught.

## Isolation level

The isolation level of an external database is determined by its own configuration, and ODC does not alter it. This setting cannot be modified by the developer at the connection or query level.

## Related resources

The following resource describes what the platform guarantees and what you check in a Mentor Studio proposal.

* For what the platform guarantees and what you validate, refer to [Platform guarantees and AI interpretation](../ai-and-mentor/odc-ai-and-platform.md).
