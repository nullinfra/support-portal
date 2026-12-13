---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/managing_outsystems_platform_and_apps/asset_portfolios/forge_assets_with_multiple_portfolios/"}]
---

# Forge assets with multiple portfolios

In a multi-portfolio organization, installing and updating Forge assets is portfolio-scoped. An installed Forge asset belongs to a portfolio, and you manage it like any other asset in that portfolio.

## Portfolio ownership of installed assets

In a multi-portfolio organization, you choose the portfolio that owns the asset during installation. The asset follows that portfolio's stages, configurations, and access controls.

Forge installs each asset in one portfolio in your organization.

You can't move an asset to a different portfolio after installation.

## Portfolio level permissions

The permissions to install and update Forge assets are portfolio level. You install or update Forge assets only in portfolios where you have the relevant Forge permissions.

For more information about portfolio level permissions, refer to [User management with multiple portfolios](../identity-users-security/portfolios-user-management.md).

## Dependencies

When you install a Forge asset, Forge also installs required dependencies. Portfolio-scoped permissions apply to the asset you install and any dependencies that Forge installs with it.

## Cloned assets

After installation, Forge assets are locked. Locked means the asset is read-only:

* You use the Forge asset in your apps.
* You open the Forge asset in ODC Studio to inspect it.
* You don't edit the Forge asset's implementation.

Clone a Forge asset only when you need to modify its implementation. When you clone an installed asset, you choose which portfolio the clone belongs to. The clone is a separate copy of the asset in your organization that you can edit, and it follows the target portfolio's stages, configurations, and access controls. Apps that reference the original Forge asset continue to reference it until you update them to reference the clone.

Cloned assets aren't supported and don't receive updates from the original Forge asset. For more information, refer to [Modify an installed Forge asset](../forge/install.md#modify-an-installed-forge-asset).

## Related resources

For more information about Forge and portfolio context, refer to:

### Forge

* [Install or update a Forge asset](../forge/install.md)

* [Forge](../forge/intro--odc-forge.md)

### Portfolio context

* [Asset portfolios](portfolios-overview.md)
