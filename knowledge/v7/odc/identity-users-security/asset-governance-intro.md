---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/odc_rest_api_use_cases/asset_creation_governance/"}]
---

# Asset creation governance

You can use ODC REST APIs to restrict who creates new assets in your development stage and automate approved creation requests. You prevent unapproved assets from accumulating, such as unused or duplicate apps, libraries, agents, and workflows. You keep visibility and control over what assets exist, who owns them, and why you created them.

In this governance model:

* If you are a developer, you submit a request for a new asset.
* If you are an approver, such as an IT architect, you review and approve the request.

## Example governance flow

To implement governed asset creation, follow these steps:

1. Remove the **Asset management > Create** permission from developer roles.

1. Provide a request and approval process for creating new assets, such as an OutSystems app, workflow, or third-party tool.

1. After you approve the request, run your approval automation to create the asset and grant access to the requesting user or team.

    To grant access to a team, add the asset to the team. The members of the team then hold their team role on the asset.

## Next steps

To implement the approval automation, follow these API procedures:

1. [Get a list of available templates](../deployment-and-lifetime/list-templates.md) — Identify the template asset key, `templateKey`. Skip this procedure when you create an empty asset.

1. [Create an asset from scratch or from a template](../deployment-and-lifetime/create-asset.md) — Create the asset and copy the asset key, `applicationKey`, from the response.

1. [Manage asset permissions](manage-asset-permissions.md) — Grant an organization role to the requesting user and scope it to the new asset key, `applicationKey`. To grant access to a team, add the asset to the team.

## Related resources

* [Using OAuth 2.0 to access public REST APIs](../studios-and-getting-started/using-oauth-access-api.md)

* [Teams and asset ownership](teams.md)

* [Asset Repository API reference](../deployment-and-lifetime/asset-v1.md)

* [User and Access Management API reference](../deployment-and-lifetime/identity-v1.md)

* [Apply the principle of least privilege](best-practices-user-management.md#apply-the-principle-of-least-privilege)
