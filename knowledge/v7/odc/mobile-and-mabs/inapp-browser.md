---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/mobile_apps/use_mobile_plugins/outsystems_supported_mobile_plugins/inappbrowser_plugin/"}]
---

# InAppBrowser plugin

Applies only to Mobile Apps.

This documentation page applies to version 2.0.0 of the plugin and onwards.

Use the InAppBrowser plugin to open external URLs directly in your application, either within a web view, or a system in-app browser (Custom Tabs for Android and SafariViewController for iOS). You can also use the plugin to open URLs in the device's default browser.

All three browser targets of the plugin behave like standard web browsers, and can't access Cordova or Capacitor APIs. For this reason, the plugin is recommended if you need to load third-party (untrusted) content, instead of loading it into the main Cordova or Capacitor WebView (for example, using the RedirectToURL destination). The plugin's browser targets are not subject to the allowlist.

The InAppBrowser plugin is dual-stack, as it uses a Cordova plugin for Cordova apps, and a Capacitor plugin for Capacitor apps. For more information check [cordova-outsystems-inappbrowser](https://github.com/OutSystems/cordova-outsystems-inappbrowser) and [capacitor-os-inappbrowser](https://github.com/ionic-team/capacitor-os-inappbrowser).

As a good practice, verify that the plugin is available in the app. Use the **Logic > Client Actions > InAppBrowserPlugin > CheckInAppBrowserPlugin** action to check for the plugin's availability before using other plugin actions. If the plugin isn't available to the app, display an error to your users.

The **CheckInAppBrowserPlugin** can return a warning with code "OS-PLUG-IABP-0002" that means you're using an older version of the native (Cordova) plugin. In other words, you updated the plugin in your environment but didn't generate a new native build. We recommend building and distributing a new version of your app.

To learn how to install and reference a plugin in your OutSystems apps, and how to install a sample app, see [Adding plugins](intro--odc-mobile-plugins.md#adding-plugins).

## Open a URL in a web view inside the app

To create the logic to open a URL in a web view, follow these steps in ODC Studio:

1. Go to **Logic > Client Actions > InAppBrowserPlugin** and drag the **OpenInWebView** action to your flow.

1. Pass in the URL you want to open, as a **Text**, in the **URL** input parameter of the **OpenInWebView**.

1. Optionally, you can set the **Options** input parameter, passing in a structure of type **WebViewOptions**.

1. As a good practice, you should handle the result of calling the action by checking the **Success** output parameter. If any errors or warnings occur, you can check them using the **Error** and **Warning** output parameters.

Here's the result of opening a URL in the web view, on Android:

## Open a URL in a system browser inside the app

To create the logic to open a URL in a system browser (SafariViewController for iOS and Custom Tabs for Android), follow these steps in ODC Studio:

1. Go to **Logic > Client Actions > InAppBrowserPlugin** and drag the **OpenInSystemBrowser** action to your flow.

1. Pass in the URL you want to open, as a **Text**, in the **URL** input parameter of the **OpenInSystemBrowser**.

1. Optionally, you can set the **Options** input parameter, passing in a structure of type **SystemBrowserOptions**.

1. As a good practice, you should handle the result of calling the action by checking the **Success** output parameter. If any errors or warnings occur, you can check them using the **Error** and **Warning** output parameters.

Here's the result of opening a URL in the system browser, on iOS:

## Open a URL in an external browser outside the app

To create the logic to open a URL in an external browser, outside the your app, follow these steps in ODC Studio:

1. Go to **Logic > Client Actions > InAppBrowserPlugin** and drag the **OpenInExternalBrowser** action to your flow.

1. Pass in the URL you want to open, as a **Text**, in the **URL** input parameter of the **OpenInExternalBrowser**.

1. As a good practice, you should handle the result of calling the action by checking the **Success** output parameter. If any errors or warnings occur, you can check them using the **Error** and **Warning** output parameters.

Here's the result of opening a URL in the external browser, on Android (Google Chrome):

## Handle browser events

Your app can handle events triggered when the browser finishes loading a URL, when navigation occurs, and when the user closes the browser.

To enable this functionality, use the **InAppBrowserEvents** block. This block allows you to handle the following events:

* **OnBrowserPageLoaded**: Triggered when the browser finishes loading a page.
* **OnBrowserPageNavigationCompleted**: Triggered when navigation within the browser is completed.
* **OnBrowserClosed**: Triggered when the browser is closed by the user.

Add the **InAppBrowserEvents** block to every screen where you want these events to be handled.

* **OnBrowserPageLoaded** and **OnBrowserClosed** apply only to the **OpenInWebView** and **OpenInSystemBrowser** actions.
* **OnBrowserPageNavigationCompleted** applies only to the **OpenInWebView** action.

## Close (only applies to OpenInWebView and OpenInSystemBrowser)

The plugin also offers a **Close** client action that you can use to automatically close the browser, provided that it was open with either the **OpenInWebView** or **OpenInSystemBrowser** actions.

To create the logic to close an open browser, follow these steps in ODC Studio:

1. Go to **Logic > Client Actions > InAppBrowserPlugin** and drag the **Close** action to your flow.

1. As a good practice, you should handle the result of calling the action by checking the **Success** output parameter. If any errors or warnings occur, you can check them using the **Error** and **Warning** output parameters.

## Opening HTTP URLs with OpenInWebView on Android

The plugin provides an extensibility setting that can be used to enable your app to open HTTP URLs in the web view. Use the extensibility setting exposed by the plugin if:

* You're using the plugin in a Capacitor app.
* You're using at least version 2.8.0 in a Cordova app.

To enable, set the **AllowHttpTraffic** extensibility setting in your app's detail page in the Portal, under the **Mobile distribution** tab. If you don't explicitly set this setting, it won't be enabled by default.

If you're using a Cordova app with an older version of the plugin (until 2.7.3), use the following configuration.

Set the **InAppBrowserCleartextTrafficPermitted** preference in your app's extensibility configurations, as follows:

(Recommended) Using the universal extensibility configurations schema:

```json
{
  "appConfigurations": {
    "cordova": {
      "preferences": {
        "android": {
          "InAppBrowserCleartextTrafficPermitted": "true"
        }
      }
    }
  }
}
```

Using the Cordova-based extensibiility configurations schema (for MABS versions lower than 12):

```json
{
  "preferences": {
    "android": [
      {
        "name": "InAppBrowserCleartextTrafficPermitted",
        "value": true
      }
    ]
  }
}
```

## Adding necessary permissions to upload files within the web view on iOS

To allow users to upload photos or videos in a page opened in a web view (using **OpenInWebView**), you may need to configure specific iOS usage descriptions. If the web page gives users the option to capture new photos or videos, you must add the iOS usage descriptions for the camera and microphone to your app.

To add the necessary usage descriptions, set the following preferences in the Extensibility Configurations of your app.

(Recommended) Using the universal extensibility configurations schema:

```json
{
  "appConfigurations": {
    "permissions": {
      "ios": {
        "NSCameraUsageDescription": "This app uses the camera to take photos and record videos.",
        "NSMicrophoneUsageDescription": "This app uses the microphone when recording videos."
      }
    }
  }
}
```

Using the Cordova-based extensibiility configurations schema (for MABS versions lower than 12):

```json
{
  "preferences": {
    "ios": [
      {
        "name": "NSCameraUsageDescription",
        "value": "This app uses the camera to take photos and record videos."
      },
      {
        "name": "NSMicrophoneUsageDescription",
        "value": "This app uses the microphone when recording videos."
      }
    ]
  }
}
```

## Using the plugin in Capacitor apps

If you need to enable your Android app to open HTTP URLs in the plugin's WebView you should set the **CleartextTrafficPermitted** Extensibility Setting to **True**.

You can change Extensibility Settings by opening your application in ODC Portal and going to Mobile distribution tab.
