---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_api_use_cases/ci_cd_automation/setting_the_release_version_and_release_notes/"}]
---

# Setting the release version and release notes

This article explains how to use OutSystems APIs to programmatically set the release version and the release notes before deploying your asset to production. By locking the exact revision, enabling reliable rollbacks, and clearly communicating what changes were made between releases, you make each deployment traceable and auditable.

## Prerequisites

Before using the APIs to set the release version and release notes, ensure that you have:

* [Generated an access token](../studios-and-getting-started/get-access-token.md) from an API client with these [permissions](../identity-users-security/create-api-client.md#edit-permissions-of-api-client):
    * [Asset management > Change](https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_apis/asset_repository_api/#patch-/assets/-assetKey-/revisions/-revisionNumber-)
    * [Release management > Release](https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_apis/asset_repository_api/#patch-/assets/-assetKey-/revisions/-revisionNumber-)
* The [revision number](../deployment-and-lifetime/select-revision-build.md#select) you want to deploy
* The key of the asset to be deployed

    To get the asset key, go to **Portal** > **Apps**, and select the asset you want to deploy. In the URL, copy the asset key after "application?id=", as shown in this example:

    You can also retrieve the asset key programmatically, using `GET /api/asset-repository/v1/assets` with the necessary filters.

## Set the release version and release notes

Before deploying to production, define a release version and release notes, and tag the revision you want to deploy with that version and those release notes. Follow these steps:

1. The next version to tag needs to be higher than the current one. To check the current version, look up the highest version tagged:

    `GET /api/asset-repository/v1/assets/{assetKey}/highest-tag-revision`

1. To define the next version, calculate it automatically or prompt the user to define it. Also define the release notes, and then patch the revision:

    `PATCH /api/asset-repository/v1/assets/{assetKey}/revisions/{revisionNumber}`

    In the body, pass the release version and the release notes:

        {
        "tag": "<release version>",
        "releaseNotes": "<release notes>"
        }

## Next steps

* [Reviewing asset configurations](../deployment-and-lifetime/asset-configurations.md)
* [Deploying your asset to the target stage](../deployment-and-lifetime/deploy-asset.md)
