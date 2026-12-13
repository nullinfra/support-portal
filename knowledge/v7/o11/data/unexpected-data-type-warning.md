---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/warnings/unexpected_data_type_warning/"}]
---

# Unexpected Data Type Warning

## You are comparing an identifier with a different data type. Recheck the expression or use a Data Conversion function.

**Cause**

You are comparing two Entity identifiers of different [data types](available-data-types.md).

**Recommended action**

Check the [Entity identifiers](https://success.outsystems.com/Documentation/11/Developing_an_Application/Use_Data/Data_Modeling/Entities#Primary_Key) that you are comparing in your [expression](../studios-and-getting-started/intro--product-expressions.md).

## &lt;Type> data type expected instead of &lt;Type>. Recheck the expression or use a Data Conversion function.

**Cause**

You are using the incorrect data types in an expression or in a Built-in function.

**Recommended action**

Check the [data types](available-data-types.md) managed in your [expression](../studios-and-getting-started/intro--product-expressions.md) or used in the [Built-in function](../logic/builtinfunctions.md).

## &lt;Type&gt; data type expected instead of &lt;Type&gt; for &lt;Record&gt; record. Consider changing the data type to &lt;Type&gt; in attribute &lt;Attribute Name&gt; on Static Entity &lt;Static Entity Name&gt;.

**Cause**

You are using the incorrect [data type](available-data-types.md) to reference a Record of another [Static Entity](entity-static.md).

**Recommended action**

If you want to reference a Record of another Static Entity, make sure the data type of the Entity Attribute that references the Static Entity is `<Static Entity Name> Identifier`.
