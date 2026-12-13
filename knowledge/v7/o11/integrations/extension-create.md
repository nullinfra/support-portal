---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/integration_with_external_systems/extend_logic_with_your_own_code/extension_life_cycle/create_an_extension/"}]
---

# Create an Extension

Integration Studio enables you to create an extension — a set of **Actions**, **Entities**, and **Structures** available in Service Studio but implemented in third-party technologies. An extension can be [used in any module](extension-use.md) after it's published in the Platform Server.

To publish a new extension you must be granted the **Change & Deploy Applications** permission.

If you don't have LifeTime installed in your infrastructure, User Management is done in Service Center. In this case, to publish a new extension you must be granted the following permissions:

* **Allow Extensions**
* **Allow Foreign Entities**, if your extension exports entities
* **Allow New Database Connection**, if your extension defines new database connections

## How to create an extension

1. In the **File** menu or in the toolbar, click **New**.

1. Provide the information in the **Connect to Environment** window and click **Connect**. This step is required only once per session.

1. Specify the values for the following properties:

    * **Name**: name of the extension.
    * **DBMS**: indicates the Database Management System (DBMS) type that the extension is prepared to work with.
    * **Description**: description of the extension.

You can later change the properties in [Extension Editor](extension--product-editor.md).

## Extension Elements

After creating the extension, you define [actions](action-define.md), [structures](structure-define.md), [entities](entity-define.md), and [resources](resource-define.md) that correspond to the elements exported by the external component you are using.

Integration Studio automatically creates the necessary [source files](extension-source-files.md) that allow you to start developing the behavior of the actions. You can check them in the [Resources](resources-tree.md) tree of this extension.
