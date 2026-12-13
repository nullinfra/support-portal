---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/integration_with_external_systems/extend_logic_with_your_own_code/managing_extensions/define_extension_structures/"}]
---

# Define Extension Structures

Integration Studio provides some base data types, such as Integer or Text, but you can define more complex data types using Structures. Once structures are defined, they can be used in the data type definition of parameters and attributes. In such cases, you should use the Record data type or the Record List data type.

A structure is necessary when you are integrating with a component that handles complex data in a .NET class. For example, suppose that, in this component, you have a File class with two attributes: File Name and File Size. In Integration Studio, you may create a Structure with this definition and, afterward, use it in the definition of your records or record lists.

To create a structure do the following:

1. Right-click on the Structures folder in the Multi-tree Navigator and select the Add Structure option.

1. Specify the following properties:

    * **Name**: name of the structure
    * **Description**: description of the structure

    For more details about these properties, see [Structure Properties](../data/structure.md).

1. Specify the attributes of the structure by simply editing the [Attributes Editor](../data/attributes.md).

 The [Structure editor](structure--product-editor.md) allows you to change the structure properties.

Once the structures are defined and the extension is published on the Platform Server, the Service Studio developer simply needs to add a reference to these structures in order to [use them](extension-use.md) in the module.
