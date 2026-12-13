---
type: Error Code
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/errors_and_warnings/integration_studio_errors/invalid_parameter_error/"}]
---

# Invalid Parameter Error

Message
: `<parameter> data type is invalid.`

Cause
: The data type of the parameter is not valid.

Recommendation
: Edit the [action parameter](../integrations/action-parameter--product-element-property.md) and set a valid data type for it.

---

Message
: `'<parameter>' data type is invalid: '<entity>' has no attribute set as Identifier.`

Cause
: The attribute set in the output parameter is not an Identifier attribute and there's no Identifier attribute defined in the entity.

Recommendation
: Edit the [entity](../integrations/entity-define.md), define the Identifier attribute, and set it on the [action parameter](../integrations/action-parameter--product-element-property.md).

---

Message
: `<parameter> must be set as 'Input' to use 'Mandatory'.`

Cause
: The output parameter is set as Mandatory but only input parameters can be set as Mandatory.

Recommendation
: Edit the [action parameter](../integrations/action-parameter--product-element-property.md) and un-set it as mandatory.
