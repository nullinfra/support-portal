---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/mobile_apps/use_mobile_plugins/outsystems_supported_mobile_plugins/location_plugin/"}]
---

# Location plugin

Use the location plugin to enable an application to access the GPS capabilities of the user device, like latitude, longitude, and altitude. This plugin works with native mobile apps, progressive web apps (PWAs), and web apps.

Refer to [Use mobile plugins](intro--odc-mobile-plugins.md#adding-plugins) to learn how to install and reference a plugin in your OutSystems apps.

## Add necessary permissions (property list keys) for location (iOS only)

To use the location plugin on iOS, provide descriptions for two property list keys: **NSLocationWhenInUseUsageDescription** and **NSLocationAlwaysAndWhenInUseUsageDescription**.

From plugin version 2.2.0, set the **LocationWhenInUseUsageDescription** and **LocationAlwaysAndWhenInUseUsageDescription** extensibility settings in the **Mobile distribution** tab of the ODC Portal.

If you don't configure these settings, the plugin uses default values.

For plugin versions earlier than 2.2.0, add the permissions to the app extensibility configurations:

(Recommended) Using the universal extensibility configurations schema:

```json
{
  "appConfigurations": {
    "permissions": {
      "ios": {
        "NSLocationAlwaysAndWhenInUseUsageDescription": "This app accesses your location to give you the best restaurants near you.",
        "NSLocationWhenInUseUsageDescription": "This app accesses your location to give you the best restaurants near you."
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
        "name": "NSLocationAlwaysAndWhenInUseUsageDescription",
        "value": "This app accesses your location to give you the best restaurants near you."
      },
      {
        "name": "NSLocationWhenInUseUsageDescription",
        "value": "This app accesses your location to give you the best restaurants near you."
      }
    ]
  }
}
```

## Using the plugin

To use the location plugin actions in **ODC Studio**, go to **Logic** > **Client Actions** > **LocationPlugin**.

To prevent errors, check if the plugin is available with the action **CheckLocationPlugin** before calling any other client action. If the plugin isn't available, display an error to the user.

### Get device location

Use the **GetLocation** action to retrieve the current device location (latitude, longitude, altitude).

You can configure the action to:

* Enable high accuracy mode.
* Define a timeout.
* Set a maximum age (in milliseconds) to use a cached location.

Handle the **Success** output parameter to ensure the operation worked. If **True**, use the location data from the output. If **False**, handle the error.

### Track location in real time

To monitor the device location in real time and update your app as the position changes, follow these steps:

1. Drag the **LocationTracker** block to your screen. This block handles the **OnPositionChanged** event.

1. Use the **WatchPosition** action to start monitoring the device position. Call this action in a flow that suits your use case (for example, on screen initialization).
    * This action returns a **WatchId**. Store this identifier if you need to stop monitoring later.

1. Create a client action to handle the **OnPositionChanged** event from the **LocationTracker** block.
    * This event provides the new **Location** structure and the **WatchId**.

1. To stop monitoring, use the **ClearWatch** action with the **WatchId** you stored earlier.

## Handling errors

Apps with the Location Plugin run on many Android or iOS devices, with different hardware and configurations. To ensure a good user experience and prevent the app from crashing, handle the errors within the app.

The following actions help you handle errors. Use these actions with **If** nodes to check for errors and control how the app works.

| Variable | Action | Description |
| :---------- | :------------------ | :----------------------------------------------------------------------------- |
| IsAvailable | CheckLocationPlugin | True if the Location Plugin is available in the app. |
| Success | GetLocation | True if there aren't errors while getting the device position. |
| Success | WatchPosition | True if there aren't errors while receiving position updates in real time. |
| Success | ClearWatch | True if there aren't errors while canceling position updates in real time. |

## Actions

The following actions are available in the plugin. The Location Plugin is dual-stack, using a Cordova plugin for Cordova apps and a Capacitor plugin for Capacitor apps. For more information, refer to [cordova-outsystems-geolocation](https://github.com/ionic-team/cordova-outsystems-geolocation) and [capacitor-geolocation](https://github.com/ionic-team/capacitor-geolocation).

| Action | Description | Available in PWA |
| :------------------ | :------------------------------------------------------------------------------------------ | :--------------- |
| CheckLocationPlugin | Checks if the location plugin is available in the app. | Yes |
| GetLocation | Gets the current GPS information if the GPS is enabled on the device. | Yes |
| WatchPosition | Tracks the device position and triggers OnPositionChanged event from LocationTracker block. | Yes |
| ClearWatch | Clears a previously registered position watch. | Yes |

## MABS compatibility

The table shows the compatibility of the Location Plugin with the Mobile Apps Builds Service (MABS).

| Plugin version | Compatible with MABS version | Notes |
| :-------------- | :--------------------------- | :---- |
| 1.0.1 and later | MABS 10.0 and later. | |
| 0.1.0 and later | MABS 9.0 and later. | |
