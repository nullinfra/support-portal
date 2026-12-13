---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_api_use_cases/ci_cd_automation/releasing_a_library/"}]
---

# Releasing a library

This article explains how to use OutSystems APIs to programmatically release a library. To release a library, whether it is an OutSystems library or an external library, you must tag a revision of that library.

## Prerequisites

Before using APIs to release a library, ensure that you have:

* [Generated an access token](../studios-and-getting-started/get-access-token.md) from an API client with these [permissions](../identity-users-security/create-api-client.md#edit-permissions-of-api-client):
    * [Asset management > Change](https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_apis/asset_repository_api/#patch-/assets/-assetKey-/revisions/-revisionNumber-)
    * [Release management > Release](https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_apis/asset_repository_api/#patch-/assets/-assetKey-/revisions/-revisionNumber-)
* The [revision number](select-revision-build.md#select) you want to release
* The key of the library to be deployed

## Release your library

To release your library, you must tag the revision you want to release:

`PATCH /api/asset-repository/v1/assets/{assetKey}/revisions/{revisionNumber}`

Pass the `assetKey` and `revisionNumber`.

In the body, pass the `tag`. Example:

    {
    "tag": "<release version>",
    "releaseNotes": "<(optional) release notes>",
    "commitMessage": "<(optional) commit message>"
    }
