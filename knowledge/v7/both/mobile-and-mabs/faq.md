---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/how_to_guides/integrations/how_to_use_push_notifications_with_onesignal/"}]
---

# How to use push notifications with OneSignal

OneSignal is a service that enables push notifications, abstracting details such as the platform the device is running on. With the OneSignal plugin, OutSystems applications can send and receive push notifications.

The image below shows a push notification in an Android smartphone.

**Legacy v1 REST API Keys are being deprecated by OneSignal.** Starting **November 2, 2026**, only v2 app tokens (`os_v2_app_...`) will work with the OneSignal REST API. The `Authorization: Basic <token>` header structure remains the same — only the token value changes. If you're an existing customer using a Legacy API Key, follow the [Migrating from v1 to v2 app tokens](#migrating-from-v1-to-v2-app-tokens-o11-only) section below. For reference, see OneSignal's official [Keys & IDs documentation](https://documentation.onesignal.com/docs/keys-and-ids).

## Configuring OneSignal

You need to configure OneSignal for each of the mobile platforms it works on. Once your configuration is done, you have an Application ID and a v2 app token from OneSignal.

You can configure OneSignal for iOS and Android.

* [Initial setup of your OneSignal App](https://documentation.onesignal.com/docs/mobile-sdk-setup#step-by-step-instructions-for-configuring-your-onesignal-app)
* [Configure for iOS](https://documentation.onesignal.com/docs/ios-p12-generate-certificates)
* [Configure for Android](https://documentation.onesignal.com/docs/android-firebase-credentials "https://documentation.onesignal.com/docs/en/android-firebase-credentials")

From Android 15 onwards, users can install an app in the [Private space](https://developer.android.com/about/versions/15/features#private-space). Users can lock their private space at any time. This means that push notifications are not shown until the user unlocks it.

You cannot detect if an app is installed in the private space. If you use the OneSignal plugin for delivering critical notifications, inform your users to avoid installing your app in the private space.

For more information about the behavior changes of your app related to the private space, refer to [Android documentation](https://developer.android.com/about/versions/15/behavior-changes-all#private-space-changes).

## Installing the OneSignal plugin

Start by installing the OneSignal plugin (available for both [O11 OutSystems Forge](http://www.outsystems.com/forge/component/2119/onesignal-plugin/ "http://www.outsystems.com/forge/component/2119/onesignal-plugin/") and ODC Forge).

## Receiving notifications

For your app to receive notifications, you need to implement client-side logic to register the device in OneSignal.

Start by adding the OneSignal plugin to the mobile app in the **Manage Dependencies** menu option. This plugin contains the client-side actions to register the device.

In case you want to add logic to run on events over notifications, do the following:

1. Add the OneSignal block to the Layout block of your application.

1. Add your logic to the event handlers of the OneSignal block:

    * **OnNotificationReceived**: a Client Action that runs when the app receives a notification.
    * **OnNotificationOpened**: a Client Action that runs when the user opens a notification.

### Receiving notifications with deep links for Android

If your app is deployed to Android devices and you intend to use deep links in your notifications, you need to set an `AndroidLaunchMode` preference in your Extensibility Configurations.

This preference changes how a new [activity](https://developer.android.com/guide/components/activities/intro-activities) from your Mobile App is launched. For more information about the activity launch mode, refer to [Activity element documentation](https://developer.android.com/guide/topics/manifest/activity-element#lmode).

This extra step ensures that Android end users will be redirected to specific Screens when they click the OneSignal notification. No additional configuration is needed for iOS devices.

#### O11

Add the following to your module's Extensibility Configurations.

```json
    {
        "preferences": {
            "android": [
                {
                    "name": "AndroidLaunchMode",
                    "value": "singleTask"
                }
            ]
        }
    }
```

#### ODC

Add the `AndroidLaunchMode` preference to your application's Extensibility Configurations.

(Recommended) Using the universal extensibility configurations schema:

```json
{
  "appConfigurations": {
    "cordova": {
      "preferences": {
        "android": {
          "AndroidLaunchMode": "singleTask"
        }
      }
    }
  }
}
```

Using the Cordova-based extensibility configurations schema (for MABS versions lower than 12):

```json
    {
        "preferences": {
            "android": [
                {
                    "name": "AndroidLaunchMode",
                    "value": "singleTask"
                }
            ]
        }
    }
```

Note that you can only use the Cordova-based extensibility for MABS versions lower than 12. It won't work on MABS 12.

### Registering a device with a user

If your users need to log in to use the application, the device can be registered with that user.

One place to do it can be the “Login” screen.

Use the RegisterWithUser action to register the user along with the device.

Put it after the “DoLogin” action and it should look like this:

To set the AppId value, use the **OneSignal App ID** value from the OneSignal console.

By default, the registration action is performed asynchronously. It sends the action to register the device in OneSignal service and continues the logic execution without waiting for the registration action response. To change this behavior, set the AsyncRegister parameter to `false`. This blocks the code execution and waits until the device is registered in OneSignal service before proceeding.

Save the **OneSignal App ID** and **v2 app token** values because you need them later. To generate a v2 app token, click **Add Key** in the OneSignal dashboard's **Settings → Keys & IDs** section — the value is shown only once, so copy it immediately.

By default, notifications won’t be displayed when the application is already running in the foreground. To always display notifications, set the property InFocusDisplayOptions to `Entities.InFocusDisplayOption.NOTIFICATION`.

### Registering a device without a user

If your application does not have a login, the device can be registered without a user.

One place to do it can be the **On Application Ready** action.

Use the Register action to register the device. It should look like in the image below:

By default, the registration action is performed asynchronously. It sends the action to register the device in OneSignal service and continues the logic execution, without waiting for the registration action response. To change this behavior, set the AsyncRegister parameter to `false`. This blocks the code execution and waits until the device is registered in OneSignal service before proceeding.

Furthermore, by default, notifications aren't displayed when the application is already running in the foreground. To always display notifications, set the property InFocusDisplayOptions to `Entities.InFocusDisplayOption.NOTIFICATION`.

## Sending notifications (O11 only)

To send notifications, you need to implement server-side logic. Add the OneSignalAPI in the Manage Dependencies… menu option. This API contains the server-side actions to send notifications.

Add the server-side logic to send the notification like in the image below:

To set the OneSignalRestAPIKey and OneSignalAppId values, use the **v2 app token** and **App ID** you saved earlier.

By default, Android notifications are displayed using the bell icon. To replace this icon with the application icon, set the SmallIcon property to `"icon"` if you are generating your app using MABS 4 or below. Otherwise, set the SmallIcon property to `"ic_launcher"`.

### Defining the notification messages

To define the text of the notifications to send, set the Message input parameter to a list of "Content" structures (the "Content" structure is defined in OneSignalAPI), containing each notification message and its respective language/locale.

In the following example, two local variables were defined in the SendReminder server action where the notifications are sent: a local variable Message of data type "Content" and a local variable MessageList of data type "Content List".

To send a notification with a simple message in English, do the following in the server action flow:

1. **Assign** the message text and the English language code `"en"` to the Message local variable of data type "Content";

1. **Append** this local variable to the list of notifications to send which is kept in the MessageList local variable of data type "Content List";

1. **Send** the notification supplying the MessageList variable as the Message input parameter.

## Migrating from v1 to v2 app tokens (O11 only)

OneSignal is deprecating v1 REST API Keys on **November 2, 2026**. Existing OutSystems apps that authenticate with a v1 Legacy API Key must migrate to a v2 app token before that date.

You have two migration paths:

### Path A — Service Center override (no component upgrade)

Use this path if you can't or don't want to upgrade the OneSignal component version.

1. Generate a new v2 app token in the OneSignal dashboard: **Settings → Keys & IDs → Add Key**. Copy the value immediately — it's shown only once.
1. In OutSystems **Service Center**, open **Factory → Modules → OneSignalAPI → Integrations tab → Consumed REST APIs → Onesignal**.
1. In the **Base URL** field, enter `https://api.onesignal.com` to override the default. Click **Apply**.
1. In your application, replace the value passed to `OneSignalRestAPIKey` with the new v2 app token.

### Path B — upgrade the component

Use this path for the cleanest upgrade.

1. Upgrade the **OneSignal Plugin** component from Forge to version **3.8.1+**. The new default base URL is already `https://api.onesignal.com`.
1. Generate a new v2 app token in the OneSignal dashboard (same as Path A, step 1).
1. In your application, replace the value passed to `OneSignalRestAPIKey` with the new v2 app token.

Both paths keep the `Authorization: Basic <token>` header format working — no code changes needed in your app.

## Remarks

This article provides a simple example of implementing push notifications. However, OneSignalPlugin and OneSignalAPI (on O11) provide further client-side and server-side functionality to implement other ways of pushing notifications. For example, on the client-side, add logic to take an action when the user opens the notification or, on the server-side, push a notification only to some specific users.

For more information about **OneSignalPlugin** and **OneSignalAPI**, use the tooltips by hovering over the elements in the Service Studio.

To know more about **OneSignal**, check [this documentation](https://documentation.onesignal.com/docs).
