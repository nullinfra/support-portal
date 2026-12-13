---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/forge_errors/os_frge_ast_40003/"}]
---

# OS-FRGE-AST-40003

## Error message

`The limit value for the paged request is incorrect. Check the documentation for further guidance. If the problem persists, let us know.`

## Cause

The provided limit value is not valid. The limit sets the number of assets that you will receive in the request. It should be a number between 1 and 1000.

## Impact

You won't be able to get your request.

## Recommended action

Use a correct limit value (between 1 and 1000) or leave it empty to use the default value of 10.
If the problem persists, create a case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-FRGE-AST-40003).
