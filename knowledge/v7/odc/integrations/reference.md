---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/extend_your_apps_with_custom_code/external_libraries_sdk_reference/"}]
---

# External Libraries SDK REFERENCE

For examples using these decorators see the [basic](https://github.com/OutSystems/OutSystems.ExternalLibraries.SDK-templates/tree/main/templates/basic/OutSystems.IbanChecker) and [advanced](https://github.com/OutSystems/OutSystems.ExternalLibraries.SDK-templates/tree/main/templates/advanced/OutSystems.IbanChecker) templates in the [SDK GitHub repository](https://github.com/OutSystems/OutSystems.ExternalLibraries.SDK-templates/tree/main).

## OSActionAttribute `type`

### Namespace

OutSystems.ExternalLibraries.SDK

#### Summary

Use this attribute to decorate a public .NET method you want to expose
as an OutSystems Server Action. The method must be in the scope of a .NET
interface decorated with OSInterface.

### Description `property`

#### Summary

Defines the Description of the exposed OutSystems Server Action.

### IconResourceName `property`

#### Summary

Defines the name of the embedded resource containing the icon for
the exposed OutSystems Server Action.

### OriginalName `property`

#### Summary

Allows renaming the .NET method without breaking ODC apps consuming
the exposed OutSystems Server Action. This property holds the
original name of the method, so the key generated from the method
name remains unchanged.

### ReturnDescription `property`

#### Summary

If this .NET method has a returned value, this property defines the
description for the exposed OutSystems Server Action Output Parameter.

### ReturnName `property`

#### Summary

If this .NET method has a returned value, this property defines the
name for the exposed OutSystems Server Action Output Parameter. If
not specified, the name is the name of the method.

### ReturnType `property`

#### Summary

If this .NET method has a returned value, this property defines the
type for the exposed OutSystems Server Action Output Parameter. The
specified type must be compatible with the .NET returned type. If
not specified, the OutSystems type is inferred from the .NET type.

## OSDataType `type`

### Namespace

OutSystems.ExternalLibraries.SDK

#### Summary

Represents an enumeration of the OutSystems data types.

### BinaryData `constants`

#### Summary

Binary type

### Boolean `constants`

#### Summary

Boolean type

### Currency `constants`

#### Summary

Currency type

### Date `constants`

#### Summary

Date type

### DateTime `constants`

#### Summary

DateTime type

### Decimal `constants`

#### Summary

Decimal type

### Email `constants`

#### Summary

Email type

### InferredFromDotNetType `constants`

#### Summary

OutSystems data type is inferred from the .NET type.

### Integer `constants`

#### Summary

Integer type

### LongInteger `constants`

#### Summary

Long Integer type

### PhoneNumber `constants`

#### Summary

Phone number type

### Text `constants`

#### Summary

Text type

### Time `constants`

#### Summary

Time type

## OSIgnore `type`

### Namespace

OutSystems.ExternalLibraries.SDK

#### Summary

Use to decorate a public property/field within a .NET struct decorated
with OSStructure to specify that it shouldn't be exposed as an
OutSystems Structure Attribute.

## OSInterfaceAttribute `type`

### Namespace

OutSystems.ExternalLibraries.SDK

#### Summary

Use this attribute to decorate the entry point for the External Library.
Only one .NET interface can be decorated with this attribute in the
External Library. The interface must be implemented by a public class
with a public parameterless constructor. All public methods within this
.NET interface are exposed as OutSystems Server Actions.

### Description `property`

#### Summary

Defines the description of the External Library.

### IconResourceName `property`

#### Summary

Defines the name of the embedded resource containing the icon for
the corresponding External Library.

### Name `property`

#### Summary

Defines the name of the External Library. If not specified, that
name is the name of the .NET interface without the "I" prefix. This
property allows users to set a custom name for the External Library.

### OriginalName `property`

#### Summary

Allows renaming the .NET interface without breaking ODC apps consuming it.
This property holds the original name of the library (previous version
namespace + previous version library name), so the key generated from the
library name remains unchanged, and app references are not broken.

## OSParameterAttribute `type`

### Namespace

OutSystems.ExternalLibraries.SDK

#### Summary

Use this attribute to decorate a .NET method parameter you want to expose
as an OutSystems Server Action Parameter. The method parameter must be
in the scope of a .NET interface decorated with OSInterface.

### DataType `property`

#### Summary

Defines the type for the exposed OutSystems Server Action Parameter.
The specified type must be compatible with the .NET parameter type.
If not specified, the OutSystems type is inferred from the .NET type.

### Description `property`

#### Summary

Defines the Description of the exposed OutSystems Server Action Parameter.

### OriginalName `property`

#### Summary

Allows renaming the .NET method parameter without breaking ODC apps
consuming it. This property holds the original name of the method
parameter, so the key generated from the method parameter remains
unchanged, and app references are not broken.

## OSStructureAttribute `type`

### Namespace

OutSystems.ExternalLibraries.SDK

#### Summary

Use this attribute to decorate a .NET struct you want to expose as an
OutSystems Structure. All public fields and properties within the struct
are exposed as OutSystems Structure Attributes.

### Description `property`

#### Summary

Defines the description of the exposed OutSystems Structure.

### OriginalName `property`

#### Summary

Allows renaming the .NET struct without breaking OutSystems apps
consuming it. This property holds the original name of the struct,
so the key generated from the struct name remains unchanged, and app
references are not broken.

## OSStructureFieldAttribute `type`

### Namespace

OutSystems.ExternalLibraries.SDK

#### Summary

Use this attribute to decorate a .NET struct public property/field you
want to expose as an OutSystems Structure Attribute. The property/field
must be within the scope of a .NET struct decorated with
OSStructureAttribute.

### DataType `property`

#### Summary

Defines the type of the exposed OutSystems Structure Attribute. The
specified type must be compatible with the .NET parameter type. If
not specified, the OutSystems type will be inferred from the .NET
type.

### Decimals `property`

#### Summary

Defines the number of decimal places of the exposed OutSystems
Structure Attribute. This only applies to Decimal types. Default = 8.

### DefaultValue `property`

#### Summary

Defines the default value of the .NET struct property/field.

### Description `property`

#### Summary

Defines the type of the exposed OutSystems Structure Attribute. The
specified type must be compatible with the .NET parameter type. If
not specified, the OutSystems type will be inferred from the .NET
type.

### IsMandatory `property`

#### Summary

Defines if the exposed OutSystems Structure Attribute requires a
value to be set.

### Length `property`

#### Summary

Defines the maximum character length of the exposed OutSystems
Structure Attribute. This only applies to Decimal and Text types.
Default = 50.

### OriginalName `property`

#### Summary

Allows renaming the .NET struct property/field without breaking ODC
apps consuming it. This property holds the original name of the
struct property/field, so the key generated from the struct name
remains unchanged, and app references are not broken.

## Related resources

* [External libraries SDK README](external-logic-readme.md)

* [Extend your apps with custom code](intro--odc-external-logic.md)
