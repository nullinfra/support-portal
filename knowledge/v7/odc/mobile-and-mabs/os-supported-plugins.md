---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/mobile_apps/use_mobile_plugins/outsystems_supported_mobile_plugins/"}]
---

# OutSystems supported mobile plugins

The OutSystems-supported mobile plugins are mobile libraries that wrap the plugin so that the plugin can be used across apps. Some of them are supported when distributing your app as a progressive web app (PWA).

All supported plugins can be used in both Capacitor and Cordova apps.

The table lists the OutSystems-supported mobile plugins available in the [Forge](https://www.outsystems.com/forge/).

| Plugin | Description | Supported in PWA |
| ------------------------- | ------------------------------------------------------------ | ---------------- |
| Analytics | Firebase-based plugin that lets you gather information about app use. | No |
| AppShield | Protect your mobile apps from tampering. OutSystems AppShield hardens the native mobile build, enabling the app to detect attempts of modification and misuse. | No |
| [Barcode](intro--odc-barcode.md) | Access the camera to scan barcodes and QR codes. | Yes |
| Calendar | Access the calendar of your device. | No |
| [Camera](intro--odc-camera.md) | Access the camera capabilities of the device. | Yes |
| Ciphered Local Storage | Keep your mobile application's sensitive data safe using a ciphered local storage database. | No |
| [Cloud Messaging](../integrations/intro--odc-firebase-plugin.md) | Firebase-based plugin to give your app users a state-of-the-art notifications experience. | No |
| Contacts | Access the contacts of your device. | No |
| Crash Reporting | Firebase-based plugin that provides real-time crash reporting to help you track, prioritize, and fix stability issues. | No |
| [File](intro--odc-file-plugin.md) | Manage files and folders within the app sandbox. | No |
| [File Transfer](intro--odc-file-transfer-plugin.md) | Upload and download files in background. | Yes |
| [File Viewer](intro--odc-file-viewer.md) | View remote or app resource files. | No |
| [Haptics](intro--odc-haptics-plugin.md) | Provides physical feedback to your app users through touch and vibration. | No |
| [Health & Fitness](intro--odc-health-fitness.md) | Provides access to health and fitness data. Uses HealthKit API for iOS and Health Connect API for Android. | No |
| [InAppBrowser](inapp-browser.md) | Open external URLs directly in your application. | No |
| [Keyboard](intro--odc-keyboard-plugin.md) | Provides keyboard display, visibility control, and keyboard event tracking | No |
| [Key Store](intro--odc-keystore-plugin.md) | Store encrypted key-value pairs with optional authentication. | No |
| Local Notifications | Send app notifications to the device when the application isn't running in the foreground. | No |
| [Location](intro--odc-location.md) | Access the GPS capabilities the device. | Yes |
| OneSignal Notifications | Push notifications using OneSignal, with deep-linking and actions. | No |
| [Payments](intro--odc-payments-plugin.md) | Allows the addition of a payments experience using Apple Pay and Google Pay. | No |
| Performance Monitoring | Firebase-based plugin that lets you understand how you can improve the performance of your app. | No |
| [SSL Pinning](intro--odc-ssl-pinning.md) | Provides an extra layer of security to HTTPS communications by adding a verification of the server certificate against hashes of public keys. | No |
| Touch ID | Uses authentication with biometrics in your application. | No |

## Install a plugin and use it in your app

The plugins are available from the Forge repository. To use a plugin in your app, you first need to install the plugin to your organization and add the plugin elements to your app.

To install a supported plugin from Forge:

1. Go to ODC Portal.

1. Click **Forge** find the plugin and open the details page.
   The details page displays the mobile framework compatibility.

1. Click **Install** and follow the instructions to install the plugin. Optionally, install the demo app that comes with the plugin.

1. Once the installation finishes, add the actions you want to use as public elements in your mobile app.

## Related resources

* [Best practices for native integrations and plugins](best-practices-native-plugins.md)

* [Best practices for push notifications](best-practices-push-notifications.md)

* [Mobile plugins](intro--odc-mobile-plugins.md)
