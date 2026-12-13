---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/integration_with_external_systems/extend_logic_with_your_own_code/managing_extensions/define_extension_entities/add_an_entity/"}]
---

# Add an Entity

You can manually [add an entity](entity-define.md) to your extension as explained below. Integration Studio also provides you the [Import Entities from Database wizard](../data/entity-import-from-database.md), which, through introspection, allows you to add several entities with less effort.

To create an entity do the following:

1. Right-click the **Entities** folder in the Multi-tree Navigator and select **Add Entity**.

1. Specify the following properties:

    * **Name**: Name of the entity.
    * **Logical Database**: The external database logical name. This name is used in Service Center to map the entity to its physical database.
    * **Physical Table Name**: Physical table name.
    * **Identifier**: Attribute that uniquely identifies the entity rows.
    * **Description**: Description of the entity.
    * **Default Value behavior**: Define how the entity's attributes default values are stored in and retrieved from the database regarding being converted to `Null` or not. See [Entity Properties](../data/entity--product-element-property.md) for more information.

1. Specify the **attributes** of the entity in the [Attributes Editor](../data/attributes.md).

 The [Entity editor](entity.md) allows you to later change the action properties.

Once the entities are defined and the extension is published on the Platform Server, the Service Studio developer must add a reference to these entities to [use them](extension-use.md) in the module.
