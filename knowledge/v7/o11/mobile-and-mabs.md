---
type: Navigation
---

# Mobile apps and MABS
See also: [Architecture, quality and ways of working](architecture-and-quality.md), [Data](data.md)

## Known incidents
- [Android Mobile app with AppShield crashes on Loading](mobile-and-mabs/im-2411.md)
- [Firebase Cloud Messaging Plugin error logs with Invalid call of the OnNotificationClicked](mobile-and-mabs/im-3145.md)
- [How to confirm if AppShield obfuscation is being correctly applied](mobile-and-mabs/im-1607.md): Mobile application source code is not obfuscated, AppShield obfuscation is not working,…

## Errors and warnings
- [Change target directory error](mobile-and-mabs/change-target-directory.md)
- [Error due to deprecated MABS versions](../both/mobile-and-mabs/mabs-depecrated-error.md)
- [Invalid Extensibility Configurations](mobile-and-mabs/invalid-extensibility-configurations.md)
- [Invalid Resource Error](mobile-and-mabs/invalid-resource-error.md)
- [MABS error without documentation](../both/mobile-and-mabs/mabs-undocumented-error.md)
- [MABS errors](../both/mobile-and-mabs/intro--support-mabs.md)
- [Missing Resource Error](mobile-and-mabs/missing-resource-error.md)
- [Mobile Debugger Related Errors](mobile-and-mabs/mobile-debugger-errors.md)
- [Mobile plugins errors](../both/mobile-and-mabs/intro--support-plug.md)

## Offline Synch
- fx [Known issue - Number of local storage entity attributes limited by SQLite on Android](mobile-and-mabs/attributes-limited-sqlite.md): SQLite attribute limit
- fx [Obfuscation and retracing logs of mobile builds](mobile-and-mabs/obfuscation.md): Plugin obfuscation errors; Retrace obfuscated logs
- fx [Solve Common Mobile App Development Issues](mobile-and-mabs/solve-common-mobile-app-development-issues.md): Fix missing device data; Fix mobile UI flicker; Fix slow transition
- fx [Troubleshooting AppShield crashes](mobile-and-mabs/troubleshooting.md): Troubleshoot AppShield crashes for mobile apps on OutSystems 11 (O11) by analyzing…
- fx [Troubleshooting the OutSystems AppShield mobile plugin](mobile-and-mabs/intro--support-plugins-appshield.md): Encode signer certificate
- hw [Firebase Cloud Messaging Plugin using configurator APIs](mobile-and-mabs/firebase-cloud-messaging-plugin-configurator-api.md): Cloud Messaging actions; Cloud Messaging APIs; Cloud Messaging limitations
- hw [Firebase Cloud Messaging Plugin using server actions](mobile-and-mabs/firebase-messaging.md): Explore the integration and management of notifications in OutSystems 11 using the…
- hw [Firebase plugins](mobile-and-mabs/intro--product-firebase.md): Add Firebase plugin; Configure iOS tracking; Log Firebase Analytics
- hw [Harden the protection of mobile apps with AppShield](mobile-and-mabs/intro--product-app-shield.md): AppShield hardening
- hw [How to define Mobile App deep links](mobile-and-mabs/faq--howtos-mobile-deep-links.md): Configure Android deep link intents; Configure mobile deep links
- hw [How to maintain the state of a mobile screen](mobile-and-mabs/faq--howtos-maintain-state-mobile.md): Persist screen state
- hw [Migrating to the supported Firebase-based mobile plugins](mobile-and-mabs/intro--howtos-migrate-to-firebase-plugins.md): Migrate LogEvent action; Migrate Cloud Messaging; Migrate Firebase plugin
- hw [Mobile Data Layer](mobile-and-mabs/data-layer.md): Explore best practices for mobile data storage in OutSystems 11 (O11) to…
- hw [Mobile performance strategies and offline optimization](mobile-and-mabs/intro--product-offline.md): Offline data sync for mobile apps and PWAs using SQLite, IndexedDB, local…
- hw [Offline Sync Checklist](mobile-and-mabs/sync-checklist.md): Sync actions overview; Sync conflict avoidance; Sync status feedback events
- hw [Read-Only Data](mobile-and-mabs/read-only-data.md): Basic read-only sync; Generate sync action
- hw [Read-Only Data Optimized](mobile-and-mabs/read-only-data-optimized.md): Read-only sync pattern
- hw [Read/Write Data Last Write Wins](mobile-and-mabs/read-write-data-last-write-wins.md): Generate RW sync action; Last write wins pattern
- hw [Read/Write Data One-to-Many](mobile-and-mabs/read-write-data-one-to-many.md): One-to-many sync pattern
- hw [Read/Write Data with Conflict Detection](mobile-and-mabs/read-write-data-with-conflict-detection.md): Conflict sync pattern
- ab [Best practices for mobile development](mobile-and-mabs/bp-development.md): Optimize local storage; Use sandboxes
- ab [Best practices with multiple teams](mobile-and-mabs/bp-multiple.md): Complex mobile sync; Structure mobile modules
- ab [Cloud Messaging Configurator APIs](mobile-and-mabs/firebase-cloud-api-v1-v2.md): Explore the deprecated and updated features of OutSystems 11 (O11) Cloud Messaging…
- ab [Customize Deeplink Behavior](mobile-and-mabs/customize-deeplink-behavior.md): Customize deep links
- ab [Firebase cloud messaging plugin reference](mobile-and-mabs/firebase-cloud-messaging-ref.md): Cloud Messaging actions
- ab [Handling Optimized Complex Synchronization on Mobile Devices](mobile-and-mabs/complex-sync.md): Complex mobile sync
- ab [Offline Data Sync Patterns](mobile-and-mabs/intro--product-patterns.md): Offline sync overview
- ab [Secure the Data of your Mobile Apps](mobile-and-mabs/secure-the-data-of-your-mobile-apps.md): Data security

## Using Cordova Plugins
- fx [Barcode plugin](mobile-and-mabs/intro--product-barcode.md): Barcode plugin O11
- hw [Calendar plugin](mobile-and-mabs/intro--product-calendar.md): Calendar plugin reference; Set calendar iOS permission
- hw [Contacts plugin](mobile-and-mabs/intro--product-contacts.md): Contacts plugin reference; Remove contact by version; Set contacts iOS permission
- hw [Does OutSystems support CocoaPods](mobile-and-mabs/faq--howtos-does-outsystems-support-cocoapods.md): Check CocoaPods plugin; CocoaPods support
- hw [File Transfer plugin](mobile-and-mabs/intro--product-file-transfer-plugin.md): File transfer reference; Handle PWA file transfers; Use file transfer plugin
- hw [Health and Fitness Plugin using HealthKit and Health Connect](mobile-and-mabs/intro--product-health-fitness.md): Health background jobs; Health Fitness permissions and availability; Query health data
- hw [How to Configure Pushwoosh for iOS](mobile-and-mabs/faq--howtos-config-pushwoosh-ios.md): Configure Pushwoosh iOS
- hw [How to use push notifications with OneSignal](../both/mobile-and-mabs/faq.md): Set up push notifications; Send push notifications; Migrate OneSignal tokens
- hw [How to Use Push Notifications with Pushwoosh](mobile-and-mabs/faq--howtos-use-push-notifications-with-pushwoosh.md): Send Pushwoosh notification; Set up Pushwoosh
- hw [Key Store Plugin](mobile-and-mabs/intro--product-keystore-plugin.md): KeyStore plugin actions; Migrate KeyStore secrets; Secure KeyStore access
- hw [Location Plugin](mobile-and-mabs/intro--product-location.md): Location plugin reference
- hw [Payments Plugin](mobile-and-mabs/intro--product-payments-plugin.md): Set up payments plugin; Trigger payment flow
- hw [Using Cordova Plugins](mobile-and-mabs/intro--product-cordova-plugin.md): Build plugin wrapper; Customize plugin hooks; Reference Cordova plugin
- ab [Camera plugin version 7 reference](mobile-and-mabs/camera-ref-version-7.md): Camera plugin reference
- ab [KeyStore Plugin reference](mobile-and-mabs/keystore-ref.md): Explore the KeyStore Plugin functionalities in OutSystems 11 (O11), including client actions,…

## Extensibility configurations
- fx [Mobile app generation logs](mobile-and-mabs/mabs-logs.md): Access MABS generation log
- fx [Override the Default Mobile Extensibility Configurations](mobile-and-mabs/override-extensibility-configurations.md): Extensibility JSON limit
- fx [Troubleshooting the mobile apps generation](mobile-and-mabs/troubleshoot-mobile-apps-generation.md): Access MABS generation log; MABS build errors
- hw [Customize the application status bar](mobile-and-mabs/customize-the-application-status-bar.md): Set app preferences
- hw [Customize the application system bars with edge-to-edge display](mobile-and-mabs/customize-edge-to-edge.md): Cordova system bars; Safe area insets
- hw [Customize Your Mobile App](mobile-and-mabs/intro--product-customize-mobile-app.md): Custom splash screens; Override app config; Set app preferences
- hw [Extensibility configurations JSON schema](mobile-and-mabs/extensibility-configurations-json-schema.md): App extensibility config; Set app preferences; Set app resources
- hw [Modify the App Icon](mobile-and-mabs/modify-the-app-icon.md): App icon sizes; Custom app icons
- hw [Set the Preferences for Your Mobile App](mobile-and-mabs/set-the-preferences-for-your-mobile-app.md): Set app preferences
- hw [Use Custom Splash Screens](mobile-and-mabs/use-custom-splash-screens.md): Custom splash screens
- ab [Configure Accessible Domains for Your Mobile App](mobile-and-mabs/configure-accessible-domains.md): Allows configuring accessible domains for mobile apps to enhance security through allowlists.
- ab [Native Platforms Configuration](mobile-and-mabs/configuration-native-platforms.md): Native platforms overview

## Mobile app debugging
- fx [Android device logs](mobile-and-mabs/android-device-logs.md)
- fx [Further Recommendations on the MABS 4.0 Viewport-Fit Issue in iOS 12 Phones](mobile-and-mabs/viewport-fit-issue.md): Fix viewport-fit empty bar
- fx [Get iOS Device Logs](mobile-and-mabs/ios-device-logs.md): iOS device logs
- fx [Inspect network traffic](../both/mobile-and-mabs/inspect-http-requests-mobile.md): Inspect network traffic; Simulate slow network
- fx [Known issue - Upload widget not working for videos in iOS 10.3](mobile-and-mabs/upload-not-work-videos-ios.md): iOS video upload issue
- fx [Mobile app troubleshooting and debugging scenarios examples](mobile-and-mabs/debug-examples.md): Diagnose mobile crashes; Fix missing device data; Simulate slow network
- fx [Troubleshoot Debugger Connection Issues](mobile-and-mabs/troubleshoot-debugger-connection.md): App detection issues; Debug port conflicts; Device discovery issues
- fx [Unable to find resource](mobile-and-mabs/ota-mobile-device-logs.md): Resource not found error
- hw [Best practices for rendering data on mobile screens](mobile-and-mabs/data-rendering.md): Prevent mobile content flicker; Prioritize mobile screen content
- hw [Customize the Errors Screen](mobile-and-mabs/customize-errors-screen.md): Customize error screens
- ab [Device](mobile-and-mabs/device.md): Detect device ready
- ab [Mobile App Update Scenarios](mobile-and-mabs/mobile-app-update-scenarios.md): Automatic app updates; New build required

## App distribution
- fx [Failed to close database cannot be closed while a transaction is in progress](mobile-and-mabs/ota-database-close-fail.md): Database close error
- fx [Over-the-air upgrades](mobile-and-mabs/ota-upgrades.md): Understand OTA upgrades
- fx [Troubleshooting and known issues](mobile-and-mabs/troubleshooting-know-issues.md): Debug PWA; Override app config; Troubleshoot PWA installation issues
- hw [Advanced settings and customizations](mobile-and-mabs/advanced.md): Add custom service worker; Edit PWA manifest; Keep PWA resources
- hw [Compliance with Third Party Licenses](mobile-and-mabs/compliance-with-third-party-licenses.md): App license compliance
- hw [Distribute as a progressive web app](mobile-and-mabs/intro--product-distribute-pwa.md): Debug PWA; Distribute as PWA; Edit PWA manifest
- hw [Generate and Publish Your Mobile App to the Mobile App Stores](mobile-and-mabs/publish-app-stores.md): Prepare app store submission
- hw [Privacy updates for Apple App Store submissions](mobile-and-mabs/privacy-updates-for-apple-app-store-submissions.md): Apple privacy manifest; Configure manifest in O11; File plugin manifest
- hw [Technical Preview - Configure mobile apps updates distribution](mobile-and-mabs/intro--product-manage-distribution-options.md): Check app update mode; Configure mobile updates; Develop store-only apps
- ab [Mobile apps packaging and delivery](mobile-and-mabs/intro--product-mobile-app-packaging-delivery.md): Learn how OutSystems 11 (O11) supports mobile app packaging and delivery through…

## MABS build process
- fx [Customizing the mobile app version code](mobile-and-mabs/customize-mobile-version.md): Customize mobile app version code in OutSystems 11 (O11) using Service Center…
- fx [MABS upgrade troubleshooting guide - Android](mobile-and-mabs/mabs-troubleshooting-android.md): MABS 5 breaking changes; MABS build errors
- fx [Troubleshooting issues with MABS 5.0](mobile-and-mabs/troubleshoot-issues-with-mabs-5.md): MABS 5 breaking changes; Fix file not found error; Fix minimum SDK incompatibility
- hw [Generate and distribute your mobile app](mobile-and-mabs/intro--product-generate-distribute-mobile-app.md): Explore mobile app generation and distribution features in OutSystems 11 (O11) for…
- hw [Generate and Distribute Your Mobile App for Development Tests](mobile-and-mabs/development-tests.md): Distribute development package; Generate Android package; Generate iOS package
- hw [Generate and Distribute Your Mobile App to a Limited Group of End Users](mobile-and-mabs/limited-group-end-users.md): Limited Android package; Limited app distribution; Limited iOS package
- hw [Mobile Apps Build Service](mobile-and-mabs/intro--product-mobile-apps-build-service.md): Choose MABS version; Enable MABS service; Monitor MABS status
- hw [More Information on Generating and Distributing Mobile Apps](mobile-and-mabs/more-information.md): Android keystore setup; iOS signing setup
- hw [Publish Your Mobile Android Application to the Google Play Store](mobile-and-mabs/publish-google-play-store.md): Google Play submission; Google Play data safety; Prepare app store submission
- hw [Publish Your Mobile iOS Application to the Apple App Store](mobile-and-mabs/publish-apple-app-store.md): App Store submission

## OTA upgrade troubleshooting
- fx [Cache manifest file is corrupt or invalid](mobile-and-mabs/ota-manifest-file-corrupt.md): Fix corrupt cache manifest
- fx [Changes in Local Entity Attributes data types when they have data in the device](mobile-and-mabs/ota-changed-local-entities.md): Fix local entity type error
- fx [Could not get InputStream while trying to get cache resource](mobile-and-mabs/ota-service-error-logs.md): InputStream cache error
- fx [Downloaded resources do not match the resources listed in the moduleinfo](mobile-and-mabs/ota-mismatched-resources-moduleinfo.md): Fix hash mismatch error
- fx [Failed changes in the Local Storage Metamodel due to integrity checks](mobile-and-mabs/ota-failed-changes.md): Fix local entity type error
- fx [Failed to load cache manifest: Filepath file not found. The file was never created](mobile-and-mabs/ota-cache-load-fail.md): Fix cache manifest error
- fx [Healing resource build from prebundle: FAILED](mobile-and-mabs/ota-healing-resource.md): Healing resource error
- fx [Troubleshooting over-the-air upgrades](mobile-and-mabs/ota-upgrades-troubleshoot.md): OTA rollback behavior
- fx [Unable to switch to cache version](mobile-and-mabs/ota-switch-cache-version.md): Fix cache version switch error

## File plugin migration
- hw [Camera Plugin version 7](mobile-and-mabs/camera-plugin-version-7.md): (Version 7) Explore the Camera plugin in OutSystems 11 (O11) for capturing…
- hw [Camera Plugin version 8](mobile-and-mabs/intro--product-camera.md): Camera plugin version 8 in OutSystems 11 (O11) guides you to capture…
- hw [File plugin migration guide from version 3 to version 4](mobile-and-mabs/file-plugin-migration-guide.md): Check File Plugin version; Create blob URL; Migrate file plugin actions
- hw [File Plugin version 3](mobile-and-mabs/file-plugin-version-3.md): File Plugin version 3 covers legacy actions, binary data conversion, and storage…
- hw [File Plugin version 4](mobile-and-mabs/intro--product-file-plugin.md): File Plugin enables file and folder management within mobile app sandboxes.
- hw [File Viewer plugin](mobile-and-mabs/intro--product-file-viewer-plugin.md): File Viewer actions; File Viewer resources
- hw [Migrating Camera Plugin from version 7 to version 8](mobile-and-mabs/camera-plugin-migration-guide-7-to-8.md): Handle TakePhoto migration errors; Migrate camera actions and blocks; Update camera error codes
- ab [Camera plugin version 8 reference](mobile-and-mabs/camera-ref.md): Explore the Camera Plugin functionalities in OutSystems 11 (O11), including client actions,…

## More pages
- hw [Common plugin](mobile-and-mabs/intro--product-common-plugin.md): Use the Common Plugin to access a set of common actions between…
- hw [InAppBrowser plugin](mobile-and-mabs/inapp-browser.md): Explore the InAppBrowser plugin in OutSystems 11 (O11) for opening external URLs…
- hw [Mobile Plugins](mobile-and-mabs/intro--product-mobile-plugins.md): Explore the range of mobile plugins supported by OutSystems 11 (O11) for…
- hw [SSL Pinning Plugin](mobile-and-mabs/intro--product-ssl-pinning.md): Enhances mobile app security through its SSL Pinning Plugin, which verifies SSL…
- ab [Meeting Mobile Apps Build Service connectivity requirements](mobile-and-mabs/mobile-builder-connectivity-requirements.md): MABS network connectivity requirements: secure access to OutSystems' cloud build service using…
