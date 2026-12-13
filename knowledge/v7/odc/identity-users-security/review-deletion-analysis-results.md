---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_api_use_cases/asset_deletion_governance/review_the_deletion_analysis_results/"}]
---

# Review the deletion analysis results

The deletion analysis runs asynchronously from the request that triggers it. You must poll for completion and then review the report before approving deletion.

## Prerequisites

Before you review results, ensure that you have:

* An API client with the **Asset management > Delete** permission.

  For more information, refer to [Edit permissions of API client](create-api-client.md#edit-permissions-of-api-client).

* [Generated an access token](../studios-and-getting-started/get-access-token.md) for the API client. Include the token in the `Authorization` header.

* The `analysisKey` returned when you [perform a deletion analysis](perform-deletion-analysis.md).

## Retrieve and evaluate the analysis report

To review the final report, follow these steps:

1. Call:

    `GET /api/dependency-management/v1/deletion-analyses/{analysisKey}`

1. Check the analysis execution status:

    * `InProgress` means the analysis is still running. Wait a few seconds and call the endpoint again.
    * `Finished` means the analysis completed and includes the report.
    * `Failed` means the analysis did not complete successfully.

1. After the analysis is `Finished`, review the report status:

    * `NoIssuesFound` means no dependency issues were detected.
    * `ErrorsFound` means at least one blocking dependency issue was detected.
    * `WarningsFound` means non-blocking dependency issues were detected and require review.

1. Review the impacted assets list and check each `conflictSeverity`:

    * `Error` indicates a breaking conflict.
    * `Warning` indicates a potential impact that requires validation or refactoring.

1. Approve deletion only when all issues are resolved according to your governance policy.

## Next steps

* [Delete the asset](../deployment-and-lifetime/delete-asset.md)
