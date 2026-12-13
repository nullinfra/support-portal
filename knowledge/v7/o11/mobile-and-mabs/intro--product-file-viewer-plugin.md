---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/integration_with_external_systems/mobile_plugins/file_viewer_plugin/"}]
---

# File Viewer plugin

Applies only to Mobile Apps.

Use the File Viewer plugin to create logic that lets users open remote or app resource files. In the case of a Progressive Web App (PWA), it allows users to open and view files from their device via a file picker. On Android, users select an app to open the file. iOS provides a native preview for supported file types.

See [Adding plugins](intro--product-mobile-plugins.md#adding-plugins) to learn how to install and reference a plugin in your OutSystems apps, and how to install a demo app.

File Viewer plugin can open:

* **File from the app resources**. The plugin can access the **resources** path to load the file that's part of the app's static content. See [Working with app resources](#working-with-app-resources)
* **Remote file**. The plugin downloads the file to the app sandbox and then opens the file.

## Viewing files in Progressive Web Apps

For now, it's impossible to access and manage a file system in a PWA or browser context. This means that using this plugin in a PWA only lets you open files via the device's file picker. You can show them in an OutSystems dialog. Your application needs to manage these limitations as necessary. The File Viewer plugin sample app has an example of this.

When using the device's file picker to open PDF files, the File Viewer plugin uses [Mozilla's PDFjs Javascript library](https://github.com/mozilla/pdf.js), more specifically, the `getDocument` function passing it the file's `objectURL`.

This function uses Regex to validate the name/url passed to it and **this value is not sanitized by plugin**. As such, when using the plugin the application developer should not allow users to open random PDFs directly from the internet in their application.

## Viewing files in Android and iOS

To let users view files in the mobile apps, create logic with one of these three client actions:

1. **OpenDocumentFromLocalPath** - Provide a local file path in the **FilePath** argument.
1. **OpenDocumentFromResources** - If you want to open a file from the app resources see [Working with app resources](#working-with-app-resources).
1. **OpenDocumentFromUrl** - Provide the url pointing to a remote file in the **URL** argument.

For an example of how to use the plugin check the demo app or refer to [the example in this document](#example-of-using-file-viewer-plugin).

For opening media files in the iOS apps, use of the following three actions: **PreviewMediaContentFromLocalPath**, **PreviewMediaContentFromResources**, or **PreviewMediaContentFromUrl**.

These actions let apps handle the media files better by opening them in a media player.

## Working with app resources

Here is how to add a file as a resource and open the file with the plugin.

1. In Service Studio, go to the **Data** tab.

1. Right-click the **Resources** folder and select **Import resources**. A file dialog opens, where you can select the file you want to add as a resource.

1. Select the file you added under **Resources**, and:

    * Enter `resources` in the **Target Directory** property. Note that this value must be `resources` and you can't change it.
    * Select **Deploy to Target Directory** in the **Deploy Action** list.

1. In the **OpenDocumentFromResources** action enter `"resources\<file name>"` in the **ResourcePath** property. For example, if you add **sample.pdf** to **Resources**, the value of **FilePath** is `"resources\sample.pdf"`.

The plugin can access only the resources you deploy in the **resources** path. This is a security limitation by design. Limiting access to the plugin prevents accidental access to the resources of the app.

## Example of using File Viewer plugin

Here is an example of how to use the File Viewer plugin.

A good practice is to check if the plugin is available to the app, and report an error if not. You can check the plugin availability by using the **CheckFileViewerPlugin** action and checking the value of the **CheckFileViewerPlugin.IsAvailable** boolean (1).

When you confirm the plugin is available, use the **OpenDocumentFrom(X)** (2) action to ask the operating system to view the file, where **(X)** can be one of the three kinds of file sources the plugin can read. The example uses a [resource file](#working-with-app-resources) (3).

Finally, to confirm that the file has been opened successfully, check the **OpenDocumentFromResources.Success** boolean (4). If it is false, you may get the **OpenDocumentFromResources.Error** structure for more information. Check the [errors section](#errors) for the types of errors the plugin can return.

## Reference

More information about parts of the plugin.

### Actions

Here is the reference of the actions you can use from the File Viewer plugin. The File Viewer plugin uses a Cordova plugin, and for more information check out [cordova-outsystems-file-viewer](https://github.com/ionic-team/cordova-outsystems-file-viewer).

| Action | Description |
| ------------------------------------ | -------------------------------------------------------------------------------------------- |
| **CheckFileViewerPlugin** | Checks if the plugin is loaded. |
| **OpenDocumentFromLocalPath** | Opens a file stored in the local filesystem. For PWA, a file picker is opened. |
| **OpenDocumentFromResources** | Opens a file from the application resources. |
| **OpenDocumentFromUrl** | Opens a file from a remote URL. |
| **PreviewMediaContentFromLocalPath** | iOS only. Opens media files in the device's local filesystem, using a built-in media player. |
| **PreviewMediaContentFromResources** | iOS only. Opens media files from the application resources, using a built-in media player. |
| **PreviewMediaContentFromUrl** | iOS only. Opens media files from a URL, using a built-in media player. |

#### Deprecated Client Actions

The following client actions are still offered, but have been deprecated since version 3.0.0 of the plugin, in favor of the actions referenced above.

| Action | Description | Deprecated Reason |
| ----------------------- | ------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------- |
| **CheckPlugin** | Checks if the plugin is available in the app. | Use **CheckFileViewerPlugin** instead. |
| **OpenDocument** | Opens a remote file or a [file from the app resources](#working-with-app-resources). | Use **OpenDocumentFrom(X)** where (X) can be `LocalPath`, `Resources`, or `Url`. |
| **PreviewMediaContent** | iOS only. Action to preview media content. | Use **PreviewMediaContentFrom(X)** where (X) can be `LocalPath`, `Resources`, or `Url`. |

#### `CheckFileViewerPlugin` Behavior with old native plugin versions

A device may still be running a native build with an older File Viewer plugin version than the one currently configured for your app, for instance if it only received an over-the-air (OTA) update to its web layer instead of a new native build.

From File Viewer plugin 3.0.5 onwards, when this happens, **CheckFileViewerPlugin** returns **IsAvailable** as **True**, with **Warning.WarningCode** set to **OS-PLUG-FLVW-0002**, meaning the installed native plugin predates version 3.0.0. You can continue using all client actions (deprecated and non-deprecated).

File Viewer plugin versions between 3.0.0 and 3.0.4 returned **False** for **IsAvailable** in this scenario, so only the deprecated client actions worked.

This was fixed in version 3.0.5 of the File Viewer plugin. Update to this version, especially if you can't have your all users update to the new native build.

### Error codes {#errors}

For a complete list of mobile plugin errors, their causes, impact, and recommended solutions, refer to the [Mobile Plugins errors page](https://www.outsystems.com/tk/redirect?g=8ae41e18-fa7d-4cbe-a223-226a14abd8bf).
