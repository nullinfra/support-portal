---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_api_use_cases/ci_cd_automation/reviewing_asset_configurations/"}]
---

# Reviewing asset configurations

This article explains how to use OutSystems APIs to check the current configurations of your asset and define the configurations you want to set in the target stage before deployment.

## Prerequisites

Before using the APIs to review asset configurations, ensure that you have:

* [Generated an access token](../studios-and-getting-started/get-access-token.md) from an API client with this [permission](../identity-users-security/create-api-client.md#edit-permissions-of-api-client):
    * [Configuration management > View configurations](https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_apis/asset_configurations_api/#get-/environments/-environmentKey-/applications/-applicationKey-/revisions/deployed/configurations)
* The [key of the asset](select-revision-build.md#prerequisites) to be deployed
* The stage’s environment key for which you want to check the configurations

    To get the environment key, go to **Portal** > **Apps**, and select an asset. Select the stage to which you want to deploy. In the URL, copy the environment (stage) key after “stageid=”, as shown in this example:

    You can also retrieve the environment key programmatically, using `GET /api/portfolios/v2/environments`.

## Review asset configurations

Before proceeding with [deployment](deploy-asset.md), review the available configurations for your asset so that you can change them later in your CI/CD pipeline. Follow these steps:

1. Review the available configurations for your asset:

    `GET /api/asset-configurations/v1/environments/{environmentKey}/applications/{applicationKey}/revisions/deployed/configurations`

    Pass the environment’s key and the asset (app) key.

    The response includes the key of each configuration, which you’ll need when [changing the configurations](deploy-asset.md#configurations).

1. Prompt the user to define the configurations they want to set for that asset in the target stage.
1. Store these defined configurations in your pipeline run context for use [before deployment](deploy-asset.md#deploy).

The recommendation is to make the actual [configuration changes](deploy-asset.md#configurations) only right before deploying the asset. Otherwise, another parallel process might apply these pending configurations to the currently running version of the asset before your new revision is deployed.

## Next steps

* [Deploying your asset to the target stage](deploy-asset.md)
