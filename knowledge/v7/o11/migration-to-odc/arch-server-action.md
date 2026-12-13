---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/asset_consuming_an_odc_application_server_action/"}]
---

# Asset consuming an ODC application server action

A dependency to a server action is a strong dependency, and in ODC, dependencies to other Apps must be weak dependencies. This means that it isn't possible to consume Server actions from other apps, only from libraries.

## How to solve

You must solve this pattern in O11, before proceeding with the code conversion to ODC.

### Solve in O11

Depending on your scenario, solve this pattern in one of the following ways:

* If the server sction includes business logic, change the strong dependency to a weak dependency by [converting the server action to a service action](../logic/services.md). Unlike server actions, service actions don't share the same process and transaction with the consumers, so make sure you account for [distributed transactions](../logic/services.md#dealing-with-transactionality-and-networking) while refactoring your code.

* If the server action includes business agnostic logic to implement patterns like a an integration wrapper or logic utilities (for example for XML parsing), review the O11 to ODC architecture mapping. Converting the O11 module with the server action to an O11 library module, move that O11 module to a new O11 app, then map that new O11 app to an ODC library.
