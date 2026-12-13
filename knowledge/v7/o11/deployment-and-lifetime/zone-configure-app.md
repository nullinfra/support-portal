---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/deploying_apps/selective_deployment_using_deployment_zones/configure_an_application_to_use_a_deployment_zone/"}]
---

# Configure an Application to Use a Deployment Zone

Only available in OutSystems on-premises installations.

After creating a new deployment zone and associating one or more front-end servers to it, you can change the configuration of OutSystems applications so that the platform deploys them to this deployment zone.

## Configure an application

To configure an application to use a given deployment zone do the following:

1. Go to the Service Center management console of your OutSystems environment.

1. Go to the **Factory** section and select the **Applications** tab.

1. Click the name of the application that you are deploying to the new deployment zone.

1. In the **Operation** tab, select the desired deployment zone in the **Deployment Zone** field.

1. Click the **Save** button.

1. Republish your application for the configuration changes to take effect.
