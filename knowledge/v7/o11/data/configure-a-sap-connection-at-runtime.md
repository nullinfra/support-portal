---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/integration_with_external_systems/sap/configure_a_sap_connection_at_runtime/"}]
---

# Configure a SAP Connection at Runtime

When developing an application integrated with SAP, you define a default connection. However, you can configure specific connections to SAP in different environments, which override the default connection. This allows your application to use specific SAP systems in certain environments, without having to change or republish the module.

The steps to configure a SAP connection in an environment at runtime are the following:

1. Go to the management console of your OutSystems environment (Service Center).
1. Go to Factory section and open your application.
1. Open the module containing your SAP integration.
1. Select the Integrations tab and click on the SAP connection name to edit it.
1. Configure the SAP connection to point to the SAP system you want.
1. Click Apply.

Your SAP integration will start using the SAP connection you have just configured.
