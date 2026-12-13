---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/application_logic/server_to_client_data_transfer_optimization/"}]
---

# Server-to-client data transfer optimization

Available in Platform Server 11.12.0 or later.

Server-to-client data transfer optimization uses a sophisticated data flow algorithm that analyses how the data flows and then optimizes the transfer from the server. It works in Mobile Apps and Reactive Web Apps.

With the optimization the apps receive only the information that users of the app need. This reduces the data that the app gets and improves the performance. In particular, the users of data-demanding apps with complex database joins should notice that the apps work faster.

The optimization works for:

* Screen Aggregates
* Data Actions
* Server Actions in the logic of the client-side Screen Actions
