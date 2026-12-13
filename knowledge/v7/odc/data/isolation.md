---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/outsystems_language_and_elements/database_transaction_isolation_level/"}]
---

# Database transaction isolation level

Read committed is the ODC isolation level. It prevents sessions from seeing data from concurrent transactions until committed.

Database transactions start when there's a **write operation**. For example:

* Create
* CreateOrUpdate
* CreateOrUpdateSome
* Update
* Delete
* GetForUpdate

Database transactions end whenever there's a Commit, a Rollback, or at the end of a Request.

The Read-committed isolation level doesn't allow **dirty reads**. This means that data changed by one transaction is only visible by a concurrent transaction once those changes are committed by the first one.
