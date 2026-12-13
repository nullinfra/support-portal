---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/how_to_guides/processes/how_to_archive_old_processes_bpt/"}]
---

# How to archive old Processes - BPT

How can I archive old closed BPT Processes?

For example: queries on BPT Processes have become slower, because so many Processes have accumulated over time. I would like to archive these old processes before deleting them.

## Answer

Business Process Technology relies on a set of meta-model Entities to record data required by your business Processes. When using BPT intensively, these Entities can have a high growth rate and affect the performance of BPT queries.

To archive old Processes follow these steps:

1. Create a separate set of Entities that mirror the BPT meta-model. Use this mirror set of Entities to store old Processes before deleting them.

    If you have any Entities that reference parts of the BPT meta-model you also need to archive them or to keep track of the changes in the Entities and Foreign Keys of the archived Processes.
    If the Foreign Keys that reference the BPT meta-model have the `Delete Rule` Property set to `Protect` you need to archive/delete them before archiving the BPT Process.

1. To delete top level BPT Processes use the actions **Process\_Delete** or **Process\_BulkDelete** from the **BPT_API** extension.

    * **Process\_Delete** deletes processes individually.
    * **Process\_BulkDelete** deletes processes in bulk (with or without limitation on the number of Processes to delete) filtered by Date and/or by Process Definition.
