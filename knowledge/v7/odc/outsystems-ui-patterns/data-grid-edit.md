---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/user_interface/patterns/interaction/outsystems_data_grid_for_odc/edit_data_in_outsystems_data_grid/"}]
---

# Edit data in OutSystems Data Grid

Applies to the OutSystems UI framework only.

This example shows how to edit data in the Grid using columns.

**Prerequisites:**

* Complete [How to use the OutSystems Data Grid component](data-grid-fetch-data.md).

1. Select the **Grid** component, and on the **Properties** tab, expand **Optional Configs** and set the **AllowColumnEdit** property to **True**.

    This allows the Grid values to be edited.

1. In the Toolbox, search for Column.

    The Grid Column widgets are displayed.

1. Drag the relevant Column type to the **GridColumnsPlaceholder**.

    In this example, the **Text Column** is used.

1. On the Text Column **Properties** tab, enter the **Header** and **Binding** information.

    The **Header** property displays in the column's header. In this example, **"Name"** is entered.

    The **Binding** property displays the name of the entity and the attribute in the column. In this example, the entity is called Sample_Product and the Attribute is Name, so the Binding property is **"Sample_Product.Name"**.

1. Repeat steps 3 and 4 for the Column widgets you want to display on your Grid.

    This example uses the following:

| **Widget** | **Property** |
| --- | --- |
| **Number Column** | Header: "Stock"
 Binding: "Sample_Product.Stock" |
| **Currency Column** | Header: "Price"
 Binding: "Sample_Product.Price" |
| **Checkbox Column** | Header: "Is Favorite"
Binding: "Sample_Product.IsFavourite" |

After following these steps and publishing the module, you can test the component in your app. Double-click a cell to edit its content.

**Result**

When you edit a cell, that cell and the corresponding line are marked with a black triangle to indicate a change in data.

## Next steps

* [Save changes in OutSystems Data Grid](data-grid-save.md)
