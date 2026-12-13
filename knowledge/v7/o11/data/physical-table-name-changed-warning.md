---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/warnings/physical_table_name_changed_warning/"}]
---

# Physical Table Name Changed Warning

Message
: `Entity <entity> physical table name was set to <table'> because an external table name <table> already exists.`

Cause
: The name of the physical table name associated to the entity already exists in the database. Service Studio automatically renamed the physical table name to `<table'>` to avoid name clashing in the database.
