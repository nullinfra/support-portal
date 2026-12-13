---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_api_use_cases/asset_deletion_governance/perform_a_deletion_analysis/"}]
---

# Perform a deletion analysis

You can use OutSystems APIs to evaluate the impact of deleting an asset before performing the deletion. This analysis helps you avoid breaking dependencies in your environment.

## Prerequisites

Before you trigger a deletion analysis, ensure that you have:

* An API client with the **Asset management > Delete** permission.

  For more information, refer to [Edit permissions of API client](create-api-client.md#edit-permissions-of-api-client).

* [Generated an access token](../studios-and-getting-started/get-access-token.md) for the API client. Include the token in the `Authorization` header.

* The `assetKey` of the asset you plan to delete.

## Trigger a deletion analysis

To check dependencies and potential blockers, follow these steps:

1. Call:

    `POST /api/dependency-management/v1/deletion-analyses`

1. In the request body, provide the target `assetKey`:

```json
    {
      "assetKey": "a111a111-1aa1-1aa1-111a-a1111a1a1a11"
    }
    ```

1. Copy the `analysisKey` from the response.

    Use the `analysisKey` value to [review analysis results](review-deletion-analysis-results.md).

## Next steps

* [Review the analysis results](review-deletion-analysis-results.md)
