---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/create_case_management_and_workflow_apps/use_case_management_framework/case_management_framework_reference/"}]
---

# Case Management framework reference

The Case Management framework accelerates the creation of custom-fit business process and case management apps, by extending the capabilities provided by [Business Process Technology (BPT)](intro--product-processes.md).

## Framework architecture

The **API modules** include the actions that you can use in your applications:

* The [Case Services API](caseservices_api.final.md) includes actions used to interact with cases related to a Process.
* The [Case Configurations API](../integrations/caseconfigurations_api.final.md) includes actions used to configure a case in your app.
* The [Case Process Configurations API](../integrations/caseprocessconfigurations_api.final.md) includes actions used to configure the underlying BPT process associated with a case.

The Business Logic, or **BL**, **modules** include the process logic to support Case Management framework.

The Core Services, or **CS**, **modules** include entities to support case management concepts and functionality.

Your app should interact with Case Management framework mostly through the API modules.
