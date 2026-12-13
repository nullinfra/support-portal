---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/mobile_apps/use_mobile_plugins/outsystems_supported_mobile_plugins/key_store_plugin/"}]
---

# Key Store plugin

Applies only to Mobile Apps.

Use the Key Store Plugin to enable an application to securely store, get and remove secrets (key-value pairs) such as usernames, passwords, tokens, certificates, or other sensitive information on iOS and Android devices.

See [Adding plugins](intro--odc-mobile-plugins.md) to learn how to install a plugin in your OutSystems apps.

## Add iOS permissions for the plugin

From version 1.4.0, to use the **InvalidateOnBiometricChange** feature on iOS, provide a description for the following property list key:

* **NSFaceIDUsageDescription**

By default, **NSFaceIDUsageDescription** is set to "We use your facial features for authentication purposes." You can set your own description using the extensibility setting **FaceIdUsageDescription**. Set this in the **Mobile distribution** tab on your app's detail page in the Portal.

## Manage your secrets

To manage secrets and provide a good user experience:

* Create logic to set, get and remove a secret
* Create logic to handle errors

### Creating logic to set, get and remove a secret

The KeyStore Plugin actions are in the Logic tab of ODC Studio, in **Client Actions > KeyStorePlugin**.

#### Check if the plugin is available in the app

To prevent errors, it's a best practice to check if the plugin is available (1) with the action **CheckKeyStorePlugin**. If the plugin isn't available to the app, display an error to the user (2).

#### Set a value

You can use the **SetValue** action to set a new secret (3). In the **SetValue** action, you set the key-value pair and the key authentication method.

Check if setting a value works by verifying the value of **SetValue.Success** (4) is **True**. If **False**, you can add an **Error** and enter a **Message** that users can see in case of an error.

#### Get a value

You can use the **GetValue** action to get a specific secret (5). In the **GetValue** action, you can get the value by using the Store name and the Key parameter.

Check if getting a value works by verifying the value of **GetValue.Success** (6) is **True**. If **False**, you can add an error message.

#### Remove a key

Use the **RemoveKey** action to remove a specific key (7). In the **RemoveKey** action, you can remove the key by using the Store name and the Key parameter.

Check if removing a key works by verifying the value of **RemoveKey.Success** (8) is **True**. If **False**, you can add an error message.

### Choose authentication to access your secrets

You can optionally set additional authentication to access your key-value pairs by setting the value for **KeyAuthentication** in the **SetValue** client action.

By default, you don't need authentication to access the pair (**False**). If **True**, access to the pair requires an additional user authentication method. This authentication method depends on the user's device lock screen settings.

Any value chosen for the KeyAuthentication variable doesn't affect the security of your secrets. Whether the key-value pair requires authentication or not, secrets are always encrypted.

#### (Optional) Set the authentication dialog content (Android only)

You can set the content of the authentication dialog that appears to the end-user when accessing key-value pairs. More specifically, you can set values for the dialog's **title** and **subtitle**. For devices with an Android version below or equal to 10, you can also set the value for the **cancel button** (also known as **negative button**).

For Android versions 10 or lower, these values only apply to biometric authentication (for example, fingerprint). These values also apply to Android version 11 and higher when using the standard authentication methods.

For Android versions 10 or lower, when using standard authentication methods (for example, PIN), the Android system uses predefined values.

Use the plugin extensibility settings if:

* You're using the plugin in a Capacitor app.
* You're using plugin version 1.3.0 or later in a Cordova app.

To customize the authentication dialog text, configure the following extensibility settings in the **Mobile distribution** tab of the ODC Portal:

* **AuthPromptTitle**
* **AuthPromptSubtitle**
* **AuthPromptCancelButton**

These settings have default values. Change them only if you need customization.

If you're using a Cordova app with plugin version 1.2.8 or earlier, use the following configuration.

Define the following Android preferences in the app extensibility configurations:

(Recommended) Using the universal extensibility configurations schema:

```json
{
  "appConfigurations": {
    "cordova": {
      "preferences": {
        "android": {
          "AuthPromptTitle": "Authentication required",
          "AuthPromptSubtitle": "Please authenticate to continue",
          "AuthPromptCancelButton": "Cancel"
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
        "name": "AuthPromptTitle",
        "value": "Authentication required"
      },
      {
        "name": "AuthPromptSubtitle",
        "value": "Please authenticate to continue"
      },
      {
      "name": "AuthPromptCancelButton",
      "value": "Cancel"
      }
    ]
  }
}
```

**Note:** These preferences are optional. If they're not set, then the values in the example above are used by default.

### Invalidate secrets on biometric change

Available from version 1.4.0.

You can set the **InvalidateOnBiometricChange** parameter in the **SetValue** client action to automatically invalidate a stored secret when the device's biometric configuration changes (for example, a new fingerprint is enrolled). This parameter only takes effect when **KeyAuthentication** is **True**.

By default, secrets are not invalidated on biometric change (**False**). If **True**, the secret becomes inaccessible after a biometric change and you must set it again.

Invalidation only applies to secrets saved with **InvalidateOnBiometricChange** set to **True**. Secrets previously saved without this flag are not affected.

On Android, invalidation only occurs if the secret was saved with Class 3 (Strong) biometrics. If the secret was not saved with Class 3 biometrics, the **InvalidateOnBiometricChange** parameter is ignored.

## Handling errors

The app with the KeyStore Plugin can run on many Android or iOS devices, with different hardware and configurations. To provide a good user experience and prevent the app from crashing, handle errors within the app.

The following actions can handle errors. Use the actions with the **If** nodes to check for errors and control how the app works.

| Variable | Action | Description |
| :---------- | :------------------ | :-------------------------------------------------------------- |
| IsAvailable | CheckKeyStorePlugin | True if the KeyStore Plugin is available in the app. |
| Success | SetValue | True if there aren't errors while setting a new key-value pair. |
| Success | GetValue | True if there aren't errors while getting a key-value pair. |
| Success | RemoveKey | True if there aren't errors while removing a key-value pair. |

## Reference

More information about the plugin.

### Actions

The KeyStore plugin uses a Cordova plugin. For more information check [cordova-plugin-secure-storage](https://github.com/OutSystems/cordova-plugin-secure-storage). The following actions are available in the plugin.

| Action | Description | Available in PWA |
| :------------------ | :------------------------------------------------------------ | :--------------- |
| CheckKeyStorePlugin | Checks if the KeyStore Plugin is available in the app. | Yes |
| SetValue | Adds or sets the key with the value in the store. | Yes |
| GetValue | Gets the value associated with the key from the store. | Yes |
| RemoveKey | Removes the key and its associated value from the store. | Yes |

### MABS compatibility

The table shows the compatibility of the KeyStore Plugin with the Mobile Apps Builds Service (MABS).

| Plugin version | Compatible with MABS version | Notes |
| :--------------- | :--------------------------- | :---- |
| 1.0.0 and later | MABS 9.0 and later. | |

## Known issues

None.

## Related resources

* [Best practices for mobile app security](best-practices-security.md)
