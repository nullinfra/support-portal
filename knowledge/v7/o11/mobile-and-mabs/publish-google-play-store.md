---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/deploying_apps/mobile_apps_packaging_and_delivery/generate_and_distribute_your_mobile_app/generate_and_publish_your_mobile_app_to_the_mobile_app_stores/publish_your_mobile_android_application_to_the_google_play_store/"}]
---

# Publish Your Mobile Android Application to the Google Play Store

Applies only to Mobile Apps.

This article describes the process you must follow to publish your application to the Google Play Store. Before you proceed, ensure your app fulfills the general [pre-requirements](publish-app-stores.md).

To publish your app to the Google Play store you must have a developer account. If you don't, [create a new Google Developer Account here](https://developer.android.com/distribute/googleplay/start.html).

## Preparation checklist

Google [provides a checklist](https://developer.android.com/distribute/best-practices/launch/launch-checklist) with instructions to ensure your application is compliant with the publishing rules and the quality required.

Pre-requirements for Android include [graphics assets](https://developer.android.com/distribute/best-practices/launch/store-listing.html#best-practices) and an [app package](https://support.google.com/googleplay/android-developer/answer/113469?hl=en).

Google also provides a video with a [list of 10 tips](https://www.youtube.com/watch?v=psu3pPdfYSM) you should follow to ensure the success of your application.

## Publishing Android Applications to Google Play

### Generate an Android build

You can generate the release (final) version of your mobile app in Service Studio or Service Center.

#### Service Studio

To generate an Android build in the Service Studio, perform the following steps:

1. Go to the app detail screen of the mobile application for which you want to generate the mobile application package. Open the **Distribute** tab.

1. Click on the **Generate Android App** button, or the Android cog icon button if you've already generated a previous Android app.

1. In the **Build type** list, select the **Release** option.

1. Keep the default app identifier assigned by OutSystems or write your own (matching reverse domain name notation, for example, **com.domain.appname**).

1. Select the keystore to sign your app and introduce the passwords. If you don't have a keystore to sign your Android apps, [check here](more-information.md#For_Android) how to do it.

1. Fill in the alias name and password of the private/public key pair to use. The alias you must use is the one generated when creating the keystore.

1. Click **Generate Android app**.

#### Service Center

 To Generate an Android build in the Service Center, perform the following steps:

1. Access Service Center console of the environment (`https://<environmentdomain>/ServiceCenter`).

1. Go to **Factory**, click on the **Applications** tab, and open your application from the applications list.

1. Select the **Distribute** tab and click on the **Configure** link for the Android entry in the **Native Platforms** section.

1. In the **Build type** drop-down menu, select the **Release** option.

    Keep the default app identifier assigned by OutSystems or write your own (matching reverse domain name notation, for example, **com.domain.appname**).

1. Select the keystore to sign your app and introduce the passwords. If you don't have a keystore to sign your Android apps, [check here](more-information.md#For_Android) how to do it.

1. Fill in the alias name and password of the private/public key pair to use. The alias you must use is the one generated when creating the keystore.

1. Click **Save** to save your settings.

1. Click **Save and Generate** and wait a few moments while the app is being generated.

1. After the app is generated, click the **download** icon near the version information to download the Android build.

## Distribute the Mobile App through the Google Play store

After the generation has been completed, scan the QR code or copy the created installation link using your device to download the Android build.

You need now to access the [Google Play Console](https://play.google.com/apps/publish) to upload your mobile app.

You have to provide the following information:

* To create the application:
    * The name
    * The default language

* To release the application:
    * Choose whether to roll out to Beta testing or Production.
    * Calculate the content rating by answering a few questions.
    * Define the pricing.
    * Define the countries and regions where it’s going to be available.
    * Define a few more requirements.
    * Fill the Google Data safety form. Check [User Privacy in OutSystems Android apps section](#privacy) for more information.

* To define the store listing:
    * The title, short description, and full description
    * The application screenshots
    * Your contacts
    * The URL of your privacy policy, if any

* Provide information for [Google Play's Data safety section](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en#types&zippy=%2Cdata-types).
    * By default, OutSystems apps collect the following data:

| Category | Data Type | Description |
| --- | --- | --- |
| App info and performance | Crash logs | Crash logs are collected in Service Center for troubleshoot purposes |
| Device or other IDs | Device or other IDs | We’re using the DeviceUUID which is solely respective to the current application installation and we're collecting it for troubleshoot purposes |

    * In this form, you must also add entries for any data that you are collecting. Include data leveraged by either custom or supported plugins.

At the final steps, you need to release the app to Beta Testing or Production, according to your choice, confirm the version and the build (APK/AAB), and start the rollout.

After completing this process your application is published and available for download at the Google Play Store.

## User Privacy in OutSystems Android apps {#privacy}

When submitting a mobile app to the store, you have to answer a few questions about the user sensitive data being collected or shared by the app. For more information about the Google Safety data form, refer to [Google Play Console Help](https://support.google.com/googleplay/android-developer/answer/10787469?hl=en).

We understand that OutSystems customers may not be fully aware on how OutSystems base apps may collect or share user data. The following table shows what kinds of data contain or may contain user sensitive data and their purposes:

| Data Type | Purpose | Detailed reason |
| --- | --- | --- |
| Crash logs | Analytics; Fraud prevention, security, and compliance | Crash logs are collected for troubleshooting purposes |
| Device or other IDs | Analytics | The deviceUUID is collected for troubleshooting purposes |
| Files and docs; Videos; Voice or sound recordings; Music files; Other audio files | App functionality | The OutSystems upload widget requires the `READ_EXTERNAL_STORAGE` permission to access user file system. This permission can be disregarded by setting the preference `AddUploadWidgetPermissions` as `false` in the application extensibility configurations |

Every network request trigger by the OutSystems runtime is performed via HTTPS which uses TLS (Transport Layer Security) to ensure secure communication channels.

This section may be updated overtime, so we recommend you check this section when uploading a new app version to the store.

We highly recommend you to review the usage of user sensitive data in other parts of your application that do not belong to the OutSystems domain by following the [Google guidelines](https://developer.android.com/guide/topics/data/collect-share).

## Google Play’s 16 KB page size compatibility requirement

Since November 1st, 2025, all new apps and updates submitted to Google Play must support 16 KB page sizes. This applies to apps targeting Android 15+ devices. [Google blog](https://android-developers.googleblog.com/2025/05/prepare-play-apps-for-devices-with-16kb-page-size.html).

OutSystems applications and supported plugins built with MABS 11 or greater are fully compliant. Developers should ensure their third-party plugins are also compliant before submitting to Google Play.

______________________________________________________________
_QR CODE is a registered trademark of Denso Wave Incorporated._
