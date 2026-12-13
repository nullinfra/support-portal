---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/mobile_apps/use_mobile_plugins/outsystems_supported_mobile_plugins/common_plugin/"}]
---

# Common plugin

Applies only to Mobile Apps.

The Common plugin provides you with a set of actions that facilitate obtaining crucial information for the development of mobile apps.

To learn how to install and reference a plugin in your OutSystems apps, as well as how to install a demo app, refer to [Adding plugins](intro--odc-mobile-plugins.md#adding-plugins).

Using the Common plugin you will be able to:

1. Write to the device console with the **ConsoleLog** client action.

1. Get the value of the **device.uuid** variable, which should uniquely identify the current device/installation, with the **GetDeviceID** client action.

1. Get the operating system the app runs on with the **GetOperatingSystem** client action.

1. Get the Capacitor or Cordova platform information with the **GetPlatform** client action.

1. Get the Webview's User Agent with the **GetUserAgent** client action.

1. Check whether Cordova is defined with the **IsCordovaDefined** client action.

    This application could still be running in a Capacitor environment even if `isCordovaDefined` is true. Please use the `GetNativeMobileFramework` Client Action to check this.

1. Create a scope for your plugin needs. For more information, refer to [Plugin manager](#plugin-manager).

1. Get the mobile framework that the application is using - **GetNativeMobileFramework** client action.

## Plugin Manager

PluginManager is a JavaScript module that allows you to create and use specific scopes in your mobile app. A scope created by the PluginManager module can be used to follow the same lifecycles as OutSystems App screens and UI Blocks, allowing you to, for example, safely perform native background tasks and dispatch related information to your OutSystems App.

For example, the [File Transfer Plugin](intro--odc-file-transfer-plugin.md) creates a scope in its **HandleDownload** and **HandleUpload** UI blocks: one scope for download-related events and another for upload-related events.

### Using Plugin Manager

To add the PluginManager JavaScript module to your app screen, follow these steps:

1. In ODC Studio, go to **Logic > Client Action > Common Plugin** and call the **InitPluginManager** client action in your screen’s **OnReady** event.

1. Add a JavaScript node to your **OnReady** flow.

1. Implement your own custom callback - for example, you can define a counter variable that gets increased when your callback is called and reset when your screen is destroyed.

1. Then, you can create your own scope by calling `OSCommonPlugin.PluginManager.createScope(<scope_name>, <on_ready_callback>, <on_destroy_callback>)`.

    For the counter example, the code inside the JavaScript node would be:

```Javascript
    var onReady = function(scope) {
        scope.counter = 0;

        scope.increaseCounter = scope.newCallback(function() {
            scope.counter += 1;
        });
    };

    var onDestroy = function(scope) {
        scope.counter = 0;
    };

    OSCommonPlugin.PluginManager.createScope("counter_scope", onReady, onDestroy);
    ```

1. To correctly destroy the new scope, you need to add logic to your screen’s **OnDestroy** event.

1. Destroy your scope by calling `OSCommonPlugin.PluginManager.destroyScope(<scope_name>)` after verifying it exists.

```Javascript
    let scope = OSCommonPlugin.PluginManager.scope("counter_scope");
    if(scope !== undefined) {
        OSCommonPlugin.PluginManager.destroyScope("counter_scope");
    }
    ```

Now you can increase your counter by calling your scope’s new callback:

```Javascript
let scope = OSCommonPlugin.PluginManager.scope("counter_scope");
if(scope !== undefined) {
    scope.increaseCounter();
}
```
