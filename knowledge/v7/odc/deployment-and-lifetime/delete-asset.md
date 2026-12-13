---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_api_use_cases/asset_deletion_governance/delete_the_asset/"}]
---

# Delete the asset

After you confirm the deletion analysis results, you can permanently remove the asset from your ODC organization.

## Prerequisites

Before deleting an asset, ensure that you have:

* An API client with the **Asset management > Delete** permission.

  For more information, refer to [Edit permissions of API client](../identity-users-security/create-api-client.md#edit-permissions-of-api-client).

* [Generated an access token](../studios-and-getting-started/get-access-token.md) for the API client. Include the token in the `Authorization` header.

* The `assetKey` of the target asset.

* A completed deletion analysis with no unresolved risks according to your governance policy.

## Delete the target asset

Deleting an asset is irreversible. This action permanently removes the asset, including its revisions and related data.

To delete the asset, follow these steps:

1. Call:

    `DELETE /api/asset-repository/v1/assets/{assetKey}`

1. Replace `{assetKey}` with the identifier of the asset you approved for deletion.

1. Confirm a successful response with status code `204 No Content`.

After this step, the asset and its historical data are permanently removed from your ODC organization.
