---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/integration_with_external_systems/extend_logic_with_your_own_code/managing_extensions/define_extension_entities/refresh_an_entity/"}]
---

# Refresh an Entity

Once an entity is [added to your extension](../integrations/entity-define.md), the definition of the corresponding table is copied into Integration Studio: columns, data types, and descriptions are imported into the extension. If the table definition changes, for example, if a new column is created, you can refresh the entity definition and retrieve it again from the database.

The entity definition in Integration Studio is replaced by the information available in the Database. Therefore, all the changes you have made to the entity will be lost. The only property that remains is the name of the entity.

To refresh an entity definition:

* Right-click the **Entities** folder and select **Refresh Entity**. Integration Studio connects the database where the corresponding table is stored and fetches the new definition.

You must be [connected to the server](../integrations/server-connect.md) where the extension will be deployed and hosted. The connection between Integration Studio and the database is established through the Platform Server.

If there are invalid attributes names, Integration Studio provides you with a warning where you can see which attributes are invalid. In this situation, the entity definition is refreshed but the invalid attributes are ignored.

 If you want to refresh the definition of several entities, you can use the [Import Entity from Database](entity-import-from-database.md) wizard.
