---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/mobile_apps/create_mobile_app_package/capacitor_and_cordova_support_in_mabs/"}]
---

# Capacitor and Cordova support in MABS

Mobile App Build Service (MABS) is an OutSystems cloud service that generates native mobile app packages for iOS and Android from an ODC mobile app.

MABS supports different versions. Each is designed to be compatible with specific Android and iOS versions while supporting new mobile technology stacks. For detailed information about the list of supported MABS versions, refer to [Mobile Apps Build Service Versions](https://success.outsystems.com/Support/Release_Notes/Mobile_Apps_Build_Service_Versions).

MABS versions earlier than 12.0 use Apache Cordova as its underlying hybrid framework.

## Dual stack support in MABS 12 and later

MABS 12 and later supports building both **Cordova apps** and [**Capacitor apps**](https://capacitorjs.com/).From ODC Portal, while building the mobile package, you can [select the mobile framework](creating-mobile-package.md) Cordova or Capacitor.

Selecting **Always use the latest stable version** defaults to the Capacitor framework for MABS 12.0 and later. Ensure that your app and its plugins are compatible with Capacitor to avoid package creation failures. For Cordova apps, OutSystems recommends [Migrating Cordova apps to Capacitor](migrate-cordova-to-capacitor.md) or select a specific MABS version and the framework manually.

Here are some recommendations for building mobile apps using MABS 12 and later:

* **For new apps:** To leverage the modern framework and its capabilities, use the Capacitor stack from the beginning and adapt or create any necessary plugins to work with it. For detailed information about what's changing from Cordova to Capacitor apps, refer to [Changes from Cordova to Capacitor apps](intro--odc-mobile.md#changes-from-cordova-to-capacitor-apps-cordova-capacitor-changes).

For detailed information about using plugins in Capacitor apps, refer to [Using plugins in Capacitor apps](intro--odc-mobile-plugins.md#using-plugins-in-capacitor-apps-use-plugins-capacitor-apps).

* **For existing Cordova apps with a tight deadline:** Continue with the Cordova stack and prepare for transition to Capacitor.

* **For existing Cordova apps in a regular maintenance or improvement cycle:** Try the Capacitor stack, identify any plugin incompatibilities, and gradually work on the migration. For detailed information about how to adapt Cordova plugins, refer to [Adapt Cordova plugin for compatibility with Capacitor](migrate-cordova-plugin.md).

## Related resources

Here are some related resources regarding extensibility configurations and plugins:

### Extensibility configuration resources

* [Universal extensibility configuration JSON schema](extensibility-configurations.md)

* [Using extensibility configuration JSON schema](extensibility-configurations-use-cases.md)

### Plugin resources

* [Building a Capacitor plugin from scratch](build-capacitor-plugin.md)

* [Adapt Cordova plugin for compatability with Capacitor](migrate-cordova-plugin.md)

### Release notes

To understand the new capabilities introduced in each version of MABS 12, refer to [MABS 12 release notes](https://success.outsystems.com/support/release_notes/mobile_apps_build_service_versions/mabs_12_release_notes/).
