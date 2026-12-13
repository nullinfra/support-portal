---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/integration_with_external_systems/extend_logic_with_your_own_code/extension_life_cycle/define_the_extension_elements/"}]
---

# Define the Extension Elements

Once your extension is [created](extension-create.md), you have to create or update the definition of its elements:

Actions
: Created [manually](action-add.md) or [imported](net-assembly-import-action--product-managing-extensions.md) from a .NET assembly.

Structures
: Created [manually](structure-define.md).

Entities
: Created [manually](entity-add.md) or [imported](../data/entity-import-from-database.md) from a specific database table.

Resources
: Most of the required files are automatically included by Integration Studio, during the extension life cycle. When the extension is created, you can check, in the [Resources](workspace.md) tree, that all the files needed for the bootstrapping are generated automatically. If necessary, you can [add other types of resources](resource-define.md), such as Help files and images.
