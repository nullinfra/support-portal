---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/mobile_apps/configure_mobile_apps/universal_extensibility_configurations_json_schema/app_extensibility_configuration_json_schema/"}]
---

# App extensibility configuration JSON schema

The schema may change with every new MABS version.

The extensibility configuration for the application defines a set of configurations that pertain to a specific application. At the top level, it is composed by the following properties:

| Property | Type | Required |
| :---- | :---- | :---- |
| [appConfigurations](#appconfigurations) | `object` | Optional |
| [buildConfigurations](#buildconfigurations) | `object` | Optional |

Example:

```json
{
  "appConfigurations": {
    // ...
  },
  "buildConfigurations": {
    // ...
  }
}
```

## `appConfigurations`

App configurations are a set of configurations that modify multiple runtime aspects and behaviors of the mobile app, from background color to how long the splash screen is visible on app launch.

`appConfigurations`

* Optional
* Type: `object`

### Properties

| Property | Type | Required | Per platform override |
| :---- | :---- | :---- | :---- |
| [cordova](#cordova) | `object` | Optional | false |
| [permissions](#permissions) | `object` | Optional | false |
| [displayName](#displayname) | `string` | Optional | true |
| [orientation](#orientation) | `string` | Optional | true |
| [targetDevice](#targetdevice) | `string` | Optional | true |
| [backgroundColor](#backgroundcolor) | `string` | Optional | true |
| [deeplinksHandler](#deeplinkshandler) | `string` | Optional | true |
| [network](#network) | `object` | Optional | true |
| [systemBars](#systembars) | `object` | Optional | true |
| [appendUserAgent](#appenduseragent) | `string` | Optional | true |
| [splashscreen](#splashscreen) | `object` | Optional | true |
| [webViewUpdate](#webviewupdate) | `object` | Optional | false |

Overriding property values per platform is achieved by referencing those properties inside `ios` and/or `android` property. Example:

```json
{
  "appConfigurations": {
    "android": {
      "displayName": "Travel Memories"
    },
    "displayName": "Travel Fragments"
  }
}
```

Where `displayName` value is overridden specifically for Android.

### `cordova`

Sets Cordova preferences for the application. Preference values can be set globally for both platforms or overridden per platform.

#### Example

```json
{
  "appConfigurations": {
    "cordova": {
      "preferences": {
        "SomePreference": 1337,
        "android": {
          "SomePreference": 0
        }
      }
    }
  }
}
```

Here, the Cordova preference `SomePreference` is being set globally with a value of `1337` but overridden with a value of `0` for Android specifically.

`cordova`

* Optional
* Type: `object`

#### Properties

| Property | Type | Required |
| :---- | :---- | :---- |
| [preferences](#cordova-preferences) | `object` | Optional |

#### `preferences` {#cordova-preferences}

Key-value pair of [Cordova preferences](https://cordova.apache.org/docs/en/12.x/config_ref/index.html#preference) to be set.

`preferences`

* Optional
* Type: `object`
* Placeholders: `extensibility settings`

##### Properties

| Property | Type | Required |
| :---- | :---- | :---- |
| `android` | `object` | Optional |
| `ios` | `object` | Optional |
| Additional properties | any of the following: `string` or `boolean` or `number` or `integer` | Optional |

### `permissions`

Define Android permissions or iOS usage descriptions in the app.

Permissions/usage descriptions values set at the app level take precedence over the values defined on library extensibility configuration.

#### Example

```
{
  "appConfigurations": {
    "permissions": {
      "ios": {
        "NSCameraUsageDescription": "This app wants to help you take a selfie."
      },
      "android": ["android.permissions.CAMERA"]
    }
  }
}
```

`permissions`

* Optional
* Type: `object`
* Placeholders: `extensibility settings`

| Property | Type | Required |
| :---- | :---- | :---- |
| android | `array` of `string` | Optional |
| ios | `object` | Optional |

### `displayName`

Override the user-visible name for the application

`displayName`

* Optional
* Type: `string`
* Placeholders: _none_
* Defaults to the OutSystems application name

### `orientation`

The orientation of the app's user interface

`orientation`

* Optional
* Type: `string`
* Placeholders: _none_

#### `orientation` Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value |
| :---- |
| `"portrait"` |
| `"landscape"` |
| `"all"` |

### `targetDevice`

iOS only

The device family being targeted by application.

`targetDevice`

* Optional
* Type: `string`
* Placeholders: _none_

#### `targetDevice` Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value |
| :---- |
| `"phone"` |
| `"tablet"` |
| `"all"` |

### `backgroundColor`

The WebView and splash screen background color

`backgroundColor`

* Optional
* Type: `string`
* Placeholders: _none_
* Defaults to the primary color of the OutSystems application

#### `backgroundColor` Constraints

**pattern**: the string must match the following regular expression:

```
^#[0-9a-fA-F]{6}$
```

### `deeplinksHandler`

Applies only to Cordova apps.

Defines how the mobile app handles deeplinks. It can be the default handler, an event handler defined in the app, or a function defined at the window object

`deeplinksHandler`

* Optional
* Type: `string`
* Placeholders: _none_
* Default value: `default`

#### `deeplinksHandler` Constraints

Applies only to Cordova apps.

**enum**: the value of this property must be equal to one of the following values:`

| Value |
| :---- |
| `"default"` |
| `"event"` |
| `"function"` |

### `network`

Defines the supported network protocol for the app: HTTPS or both HTTPS and HTTP

`network`

* Optional
* Type: `object`

| Property | Type | Required |
| :---- | :---- | :---- |
| [connections](#connections) | `string` | Optional |
| [trustedCA](#trustedca) | `string` | Optional |

### `connections`

Defines the supported network protocol for the app: HTTPS or both HTTPS and HTTP

`connections`

* Optional
* Type: `string`
* Placeholders: _none_

#### `connections` Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value |
| :---- |
| `"https"` |
| `"https_http"` |

### `trustedCA`

Android only

Sets the type of trusted certificate authorities for the app: `system`, `custom` or `both`.

`trustedCA`

* Optional
* Type: `string`
* Placeholders: _none_

#### `trustedCA` Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value |
| :---- |
| `"system"` |
| `"user"` |
| `"both"` |

### `systemBars`

System bars configurations.

#### Example

```json
{
  "appConfigurations": {
    "systemBars": {
      "style": "light"
    },
    "android": {
      "systemBars": {
        "style": "default"
      }
    }
  }
}
```

`systemBars`

* Optional
* Type: `object`

| Property | Type | Required |
| :---- | :---- | :---- |
| [style](#style) | `string` | Optional |
| [statusBarBackgroundColor](#statusbarbackgroundcolor) | `string` | Optional |

### `style`

Sets the overall system bars style. The style is based on the device appearance. If the device is using Dark mode, the system bars text will be light. If the device is using Light mode, the system bars text will be dark

`style`

* Optional
* Type: `string`
* Placeholders: _none_

#### `style` Constraints

**enum**: the value of this property must be equal to one of the following values:

| Value |
| :---- |
| `"default"` |
| `"dark"` |
| `"light"` |

### `statusBarBackgroundColor`

Sets the status bar background color. This property allows you to customize the color of the status bar to match your app's design.

`statusBarBackgroundColor`

* Optional
* Type: `string`
* Placeholders: _none_

#### `statusBarBackgroundColor` Constraints

**pattern**: the string must match the following regular expression:

```
^#[0-9a-fA-F]{6}$
```

### `appendUserAgent`

String to append to the original user agent of the app's main WebView

`appendUserAgent`

* Optional
* Type: `string`
* Placeholders: _none_

### `splashscreen`

Splash screen configurations.

These extensibility configurations are overridden if you configure the splash screen through App settings. For more information, refer to [Configure splash screen](../screens-blocks-and-events/configure-splash-screen.md).

#### Example

```json
{
  "appConfigurations": {
    "splashscreen": {
      "duration": 2000,
      "autoHide": true
    },
    "ios": {
      "splashscreen": {
        "duration": 0,
        "autoHide": false
      }
    }
  }
}
```

`splashscreen`

* Optional
* Type: `object`

| Property | Type | Required |
| :---- | :---- | :---- |
| [duration](#duration) | `number` | Optional |
| [autoHide](#autohide) | `boolean` | Optional |

### `duration`

Control the duration, in milliseconds, that the launch splash screen is visible when `autoHide` is enabled.

This value does not affect Capacitor apps built with MABS 12.1 or later. It applies only to Cordova apps.

`duration`

* Optional
* Type: `number`
* Placeholders: _none_

### `autoHide`

Whether to auto-hide the splash after `duration`.

This value does not affect Capacitor apps built with MABS 12.1 or later. It applies only to Cordova apps.

`autoHide`

* Optional
* Type: `boolean`
* Placeholders: _none_

### `webViewUpdate`

Displays an alert prompting the user to update the Android System WebView via the Google Play Store. Only applies to OutSystems Capacitor Android apps, which require a minimum WebView version of 102.

#### Example

```json
{
  "appConfigurations": {
    "webViewUpdate": {
      "enabled": true,
      "title": "WebView Update Required",
      "message": "Please update to continue.",
      "updateButtonLabel": "Update"
    }
  }
}
```

`webViewUpdate`

* Optional
* Type: `object`

| Property | Type | Required |
| :---- | :---- | :---- |
| [enabled](#enabled) | `boolean` | Optional |
| [title](#title) | `string` | Optional |
| [message](#message) | `string` | Optional |
| [updateButtonLabel](#updatebuttonlabel) | `string` | Optional |

### `enabled`

Determines whether the alert is shown when the device’s WebView version is below the minimum required

`enabled`

* Optional
* Type: `boolean`
* Placeholders: _none_
* Defaults to true

### `title`

Title text displayed in the update alert dialog

`title`

* Optional
* Type: `string`
* Placeholders: _none_

### `message`

Message text displayed in the update alert dialog

`message`

* Optional
* Type: `string`
* Placeholders: _none_

### `updateButtonLabel`

Label for the button that takes the user to the Google Play Store to update WebView

`updateButtonLabel`

* Optional
* Type: `string`
* Placeholders: _none_

## `buildConfigurations`

Build configurations are a set of configurations used at build time such as adding build resources or configuring the assets for the splash screen.

### Properties

| Property | Type | Required | Per platform override |
| :---- | :---- | :---- | :---- |
| [resources](#resources) | `object` | Optional | false |
| [icons](#icons) | `object` | Optional | false |
| [splashscreens](#splash-screen) | `object` | Optional | false |
| [buildAction](#buildaction) | `object` | Optional | false |
| [spmPreview](#spmpreview-spmpreview) | 'object' | Optional | false |

### `resources`

Set of resources that can be copied from a specific source to a target location within the generated mobile project

#### Example

```json
{
  "buildConfigurations": {
    "resources": {
      "ios": [
        {
          "source": "$extensibilitySettings.GoogleServiceInfoPlist",
          "target": "GoogleService-Info.plist"
        }
      ],
      "android": [
        {
          "source": "$extensibilitySettings.GoogleServicesJsonBinary",
          "target": "android/app/src/main/res/google-services.json"
        }
      ]
    }
  }
}
```

`resources`

* Optional
* Type: `object`

| Property | Type | Required |
| :---- | :---- | :---- |
| [android](#resource-item) | `array` of `object` | Optional |
| [ios](#resource-item) | `array` of `object` | Optional |

#### `android`

A list resources to be added to the generated Android project.

`android`

* Optional
* Type: `array` of [resource](#resource-item) items

#### `ios`

A list resources to be added to the generated iOS project.

`ios`

* Optional
* Type: `array` of [resource](#resource-item) items

#### `resource` Item

##### Properties

| Property | Type | Required |
| :---- | :---- | :---- |
| source | `string` | Required |
| target | `string` | Required |

`source`

The source for the resource. Can be one of the following:

* `string` representing a file path relative to the root folder of the generated project
* Reference to a Setting that holds a `string` value representing a path relative to the root folder of the generated project. E.g. `$extensibilitySettings.SomeTextSetting`
* Reference to a Binary Setting via `$extensibilitySettings`
* Reference to an OutSystems application image via `$images`
* Reference to an OutSystems application resource via `$resources`

Use one of the above.

* Required
* Type: `string`
* Placeholders: `extensibility settings`, `extensibility binary settings`, `images`, `resources`

`target`

* For Android, the target location is relative to the android project located under `android/` For iOS, the target location is relative to the App folder inside `ios/App/App/`
* Note that `resources` copying occurs before `cap sync` is executed. If a target location is affected by the result of `cap sync`, the resources might be missing.

The target location for the resource in the form of a file path

* Required
* Type: `string`
* Placeholders: `extensibility settings`

### `icons` {#icons}

Applies only to Cordova apps. For more information about setting the app icon for Capacitor and Cordova apps, refer to [Modify the app icon](modify-the-app-icon.md).

Sets image catalogs with your own image for each app icon size, in place of the app icon images ODC creates from the **Icon** in the app properties. For more information about the sizes and densities that each catalog must include, refer to [App icon and splash screen image catalogs](../screens-blocks-and-events/image-catalogs.md).

#### Example {#icons-example}

```json
{
  "buildConfigurations": {
    "icons": {
      "android": {
        "imageCatalog": [
          { "source": "$images.IconLdpi", "density": "ldpi" },
          { "source": "$images.IconMdpi", "density": "mdpi" },
          ...
        ]
      },
      "ios": {
        "imageCatalog": [
          { "source": "$images.Icon20", "size": "20" },
          { "source": "$images.Icon29", "size": "29" },
          ...
        ]
      }
    }
  }
}
```

`icons`

* Optional
* Type: `object`

The `icons` object has the following properties:

| Property | Type | Required |
| :---- | :---- | :---- |
| [android](#icons-android) | `object` | Optional |
| [ios](#icons-ios) | `object` | Optional |

#### `android` {#icons-android}

Android-specific configurations for the app icon.

`android`

* Optional
* Type: `object`

The `android` object has the following property:

| Property | Type | Required |
| :---- | :---- | :---- |
| [imageCatalog](#icons-image-catalog) | `array` of `object` | Optional |

#### `ios` {#icons-ios}

iOS-specific configurations for the app icon.

`ios`

* Optional
* Type: `object`

The `ios` object has the following property:

| Property | Type | Required |
| :---- | :---- | :---- |
| [imageCatalog](#icons-image-catalog) | `array` of `object` | Optional |

#### `imageCatalog` {#icons-image-catalog}

A list of app icon images. In the `android` object, each item sets the image for one screen density. In the `ios` object, each item sets the image for one app icon size.

`imageCatalog`

* Optional
* Type: `array` of `object`

Each item in the `android` list has the following properties:

| Property | Type | Required |
| :---- | :---- | :---- |
| source | `string` | Required |
| density | `string` | Required |

Each item in the `ios` list has the following properties:

| Property | Type | Required |
| :---- | :---- | :---- |
| source | `string` | Required |
| size | `string` | Required |

`source`

A reference to the image for the item. Use `$images` for an OutSystems app image, or `$resources` for an OutSystems app resource.

* Required
* Type: `string`
* Placeholders: `images`, `resources`

`density`

The screen density that the image is for, such as `mdpi`. Applies only to items in the `android` list.

* Required
* Type: `string`
* Placeholders: _none_

`size`

The app icon size in pixels that the image is for, such as `"180"`. Applies only to items in the `ios` list.

* Required
* Type: `string`
* Placeholders: _none_

### `splashscreens` {#splash-screen}

For Capacitor apps, these extensibility configurations are overridden if you configure the splash screen through app properties. For more information, refer to [Configure splash screen](../screens-blocks-and-events/configure-splash-screen.md).

Assets to customize the splash screen experience. By default, MABS 12 applications have a splash screen composed of a solid background color. Using `splashscreens` build configurations, the splash screen can be configured to have an image in the center of the screen.

#### Example

```json
{
  "buildConfigurations": {
    "splashscreens": {
      "android": {
        "logo": "$images.MyAppLogoFromAnotherDepartment"
      },
      "ios": {
        "logo": "appIcon"
      }
    }
  }
}
```

`splashscreens`

* Optional
* Type: `object`

#### Properties

| Property | Type | Required |
| :---- | :---- | :---- |
| [android](#android-1) | `object` | Optional |
| [ios](#ios-1) | `object` | Optional |

#### `android` {#android-1}

Android specific configurations for the splash screen

`android`

* Optional
* Type: `object`

Properties:

| Property | Type | Required |
| :---- | :---- | :---- |
| [logo](#logo) | `string` | Optional |
| [imageCatalog](#splash-image-catalog) | `array` of `object` | Optional |

#### `ios` {#ios-1}

iOS specific configurations for the splash screen

`ios`

* Optional
* Type: `object`

Properties:

| Property | Type | Required |
| :---- | :---- | :---- |
| [logo](#logo) | `string` | Optional |
| [imageCatalog](#splash-image-catalog) | `array` of `object` | Optional |

#### `logo`

Applies only to Capacitor apps.

Customize the logo based splash screen experience. When using `appIcon`, the application icon will be used in the center of the splash screen. Otherwise a path or reference to an image can be provided

`logo`

The value of this property can be one of the following:

* `string` representing a file path relative to the root folder of the generated project
* Reference to an OutSystems application image via `$images`
* Reference to an OutSystems application resource via `$resources`
* Literal value `appIcon`

Use one of the above.

* Optional
* Type: `string`
* Placeholders: `images`, `resources`

#### `imageCatalog` {#splash-image-catalog}

Applies only to Cordova apps.

A list of splash screen images that ODC uses in place of the splash screens it creates from the **Primary color** in the app properties. In the `android` object, each item sets the image for one orientation and screen density. In the `ios` object, each item sets the image for one image identifier. For more information about the identifiers and densities that each catalog must include, refer to [App icon and splash screen image catalogs](../screens-blocks-and-events/image-catalogs.md).

##### Example {#splash-image-catalog-example}

```json
{
  "buildConfigurations": {
    "splashscreens": {
      "android": {
        "imageCatalog": [
          { "source": "$images.SplashLandLdpi", "density": "land-ldpi" },
          { "source": "$images.SplashLandMdpi", "density": "land-mdpi" },
          ...
        ]
      },
      "ios": {
        "imageCatalog": [
          { "source": "$images.Splash2xUniversalAnyAny", "identifier": "Default@2x~universal~anyany" },
          { "source": "$images.Splash2xUniversalComAny", "identifier": "Default@2x~universal~comany" },
          ...
        ]
      }
    }
  }
}
```

`imageCatalog`

* Optional
* Type: `array` of `object`

Each item in the `android` list has the following properties:

| Property | Type | Required |
| :---- | :---- | :---- |
| source | `string` | Required |
| density | `string` | Required |

Each item in the `ios` list has the following properties:

| Property | Type | Required |
| :---- | :---- | :---- |
| source | `string` | Required |
| identifier | `string` | Required |

`source`

A reference to the image for the item. Use `$images` for an OutSystems app image, or `$resources` for an OutSystems app resource.

* Required
* Type: `string`
* Placeholders: `images`, `resources`

`density`

The orientation and screen density that the image is for, such as `port-xhdpi`. Applies only to items in the `android` list.

* Required
* Type: `string`
* Placeholders: _none_

`identifier`

The identifier of the splash screen image, such as `Default@2x~universal~anyany`. Applies only to items in the `ios` list.

* Required
* Type: `string`
* Placeholders: _none_

### `buildAction`

Build actions enable developers to customize their mobile projects. It is available for MABS 12 and uses JSON files to define which customization is to be done on the mobile project. For more information about the JSON definition for each build action, refer to [Build actions](build-actions.md).

To run multiple changes, you need to add all to the JSON file, and MABS will run each action following the order of the JSON file, top to bottom.

If you have build configurations defined at the plugin and app level, the plugin runs first.

| Property | Type | Required |
| :---- | :---- | :---- |
| [config](#config) | `Object` | Required |
| [parameters](#parameters) | `object` | Optional |

#### Example

```json
{
  "buildConfigurations": {
    "buildAction": {
        "config": "$resources.buildAction.json",
        "parameters": {
        "parameter1" : "parameterValue1",
        "parameter2" : "parameterValue2"
      }
    }
  }
}
```

#### `config`

Reference to the resource uploaded on IDE, under resources. The file must have _Deploy Action_ as _Deploy to Target Directory._ An extensibility setting can also be used to reference a file path.

The extensibility binary settings is not supported.

`config`

* Required
* Type: `object`
* Placeholders: `extensibility settings`, `resources`

#### `parameters`

The parameters to pass values to the variables defined on the json.

`parameters`

* Optional
* Type: `object`
* Placeholders: `extensibility settings`

### `spmPreview` {#spmPreview}

Enables the Swift Package Manager (SPM) build toolchain for iOS Capacitor builds. When set to `true`, the iOS build uses SPM instead of CocoaPods for dependency management.

The `spmPreview` setting is a preview feature available in MABS 12.1 and later. It applies to iOS builds only. The default build behavior is unchanged when this setting is omitted or set to `false`.

Test your app thoroughly before distributing production builds with `spmPreview` enabled.

#### Example

```json
{
  "buildConfigurations": {
    "spmPreview": true
  }
}
```

`spmPreview`

* Optional
* Type: `boolean`
* Placeholders: _none_

Extensibility configurations may be processed by OutSystems for the purposes of service improvement and troubleshooting. These configurations should not include or permit access by OutSystems to personal data or confidential or sensitive information. Customers are responsible for ensuring that no personal data or confidential or sensitive information is accessible to OutSystems through any Extensibility configurations. Where such information is included in those configurations, customers should use secret settings to prevent personal data or confidential or sensitive information from being collected by OutSystems.
