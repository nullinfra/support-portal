---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_flvw_0009/"}]
---

# OS-PLUG-FLVW-0009

## Error message

Invalid parameters.

## Platform

iOS and Android

## Cause

The parameters passed to the plugin are invalid. This error can occur in two situations:

* On Android, when a file path is provided but is not a valid path.
* When using the `OpenDocumentFromResources` or `PreviewMediaContentFromResources` client actions, the path must start with `resources/`. Providing a path that does not follow this convention causes this error.

## Impact

The document or media content cannot be opened.

## Recommended action

When using resource-based actions, make sure the path starts with `resources/` (for example, `resources/myfile.pdf`). For other actions, verify that all parameters are valid and correctly formatted before invoking the File Viewer action.

If the problem persists, open a support case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-FLVW-0009).
