---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/integration_with_external_systems/soap_web_services/consumed_soap_web_service/static_entity_consumed_soap/"}]
---

# Static Entity - Consumed SOAP

Static entity belonging to a consumed SOAP Web Service. It can be related with a "choice" or an "enum" element in the service definition.

## Properties

| Name | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- |
| Description | Text that documents the element. | | | Useful for documentation purpose.; The maximum size of this property is 2000 characters. |
| Label | Label used to describe the entity in the user interface of the application. | | | |
| Label (plural) | Label used to described the plural of the entity in the user interface of the application. | | | |
| Public | Set to Yes to allow the element to be added as dependency by other modules. | Yes | No | |
| Identifier Attribute | Attribute that uniquely identifies the entity. | | | |
| Label Attribute | Text literal or expression used as a tooltip when hovering the image or displayed when the image cannot be displayed. | | | |
| Order By Attribute | Attribute used for the default ordering of the records of the entity. | | (None) | |
| Is Active Attribute | Specifies a Boolean attribute of the entity which defines if the record is to be fetched in a query. | | (None) | |
| Name | Identifies an element in the scope where it is defined, like a screen, action, or module. | Yes | | |
| Original Name | Name as defined in the WSDL. | | | This property is only visible for referenced elements. |
| Original Namespace | Namespace as defined in the WSDL. | | | |
