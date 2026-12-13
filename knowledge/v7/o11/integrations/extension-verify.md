---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/integration_with_external_systems/extend_logic_with_your_own_code/extension_life_cycle/verify_the_extension/"}]
---

# Verify the Extension

The Verify operation checks whether the extension is valid and ready to be published in a Platform Server. This operation involves the following steps:

1. **Verify the extension definition.** Only valid extensions can be published and, therefore, used in a module. For more information, see [Verify the extension](extension-verify-definition.md).

1. **Update the source code with the extension definition.** For more information, see [Update the Extension Source Code](extension-update-source-code.md).

1. **Compile the extension.** This step will generate the main DLL (Dynamic Link Library). For more information, see [Compile the extension](extension-compile.md).

## Verifying an Extension

To verify your extension do the following:

1. In the **File** menu or in the toolbar, click **Verify**, **Verify and Save**, or [**1-Click Publish**](extension-1-cp.md).
1. Check the [Verify window](extension-verify-window.md) for any errors and warnings for your extension.
