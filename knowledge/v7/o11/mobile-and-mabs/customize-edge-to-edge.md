---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/deploying_apps/mobile_apps_packaging_and_delivery/customize_your_mobile_app/customize_the_application_system_bars_with_edge_to_edge_display/"}]
---

# Customize the application system bars with edge-to-edge display

Applies only to Cordova mobile apps.

Mobile Apps Build Service (MABS) 12 introduces changes to how mobile apps handle system bars on Android due to Android's edge-to-edge enforcement on Android 16 and above. Edge-to-edge display extends your app content to the full screen, including areas behind the status bar and navigation bar. You can also opt in to edge-to-edge on older Android versions. This document explains the preference changes from MABS 11 and how to migrate your app.

## Preference changes

| Property | Status |
| --- | --- |
| AndroidEdgeToEdge | Added |
| EdgeToEdgeGlyphTheme | Added |
| NavigationBarBackgroundColor | Added |
| StatusBarBackgroundColor | Unchanged |
| StatusBarDefaultScrollToTop | Removed/Ignored |
| StatusBarOverlaysWebView | Removed/Ignored |
| StatusBarStyle | Removed/Ignored |

## CSS changes

| Variable | Status |
| --- | --- |
| --safe-area-inset-bottom | Added |
| --safe-area-inset-left | Added |
| --safe-area-inset-right | Added |
| --safe-area-inset-top | Added |
| --status-bar-height | Removed |

## Customizing the system bars

1. Go to Service Studio.

1. Open the **home module** of your mobile app.

1. In the module tree, select the module and, in the properties editor, open the **Extensibility Configurations** editor window:

1. Add the JSON properties to customize your application system bars according to the reference information presented below.
    If you already have some extensibility configurations defined in the module, add the new content making the necessary adjustments.

1. After customizing the system bars you must install an [updated build of the mobile app](mobile-app-update-scenarios.md#situations-when-the-user-must-install-a-new-build) on the devices for the changes to take effect.

## System bars customization reference

| Property | Values | Description |
| --- | --- | --- |
| AndroidEdgeToEdge | `True` or `False` | Whether the WebView will reach edge-to-edge or just between the system bars on Android devices.
- If set to `True`, the app reports the safe area insets through the `--safe-area-inset-*` CSS variables. For more information, refer to [Safe area inset support](#safe-area-inset-support).
- If set to `False`, the style of the status bar icons is automatically managed by the system.
- If not set, defaults to `False`. |
| EdgeToEdgeGlyphTheme | `dark` or `light` | Controls the color of system bar icons and text (glyphs) when `AndroidEdgeToEdge` is set to `True`. In edge-to-edge mode the system bar background is transparent, so automatic luminance-based detection may not produce the desired result. This preference lets you explicitly choose the glyph color to match your app's background.
- `dark`: dark-colored glyphs (suitable for light backgrounds).
- `light`: light-colored glyphs (suitable for dark backgrounds).
- If not set or set to an unrecognized value, falls back to automatic luminance-based detection.
- Has no effect when `AndroidEdgeToEdge` is set to `False`. |
| NavigationBarBackgroundColor | `#000000` to `#FFFFFF` or `#00000000` | The background color of the navigation bar.
- If set to `#00000000`, the navigation bar follows the device theme.
- If set to any other hex color, the navigation bar uses that color and it does not change when the device theme changes.
- If not set, it matches the color defined in the `BackgroundColor` preference, which by default is your application's primary color.
- Has no effect when `AndroidEdgeToEdge` is set to `True`.
- Expected color format: `#RRGGBB` or `#00000000`. |
| StatusBarBackgroundColor | `#000000` to `#FFFFFF` or `#00000000` | The background color of the status bar. Operates the same way as `NavigationBarBackgroundColor`, with the addition that the status bar style (light or dark text and icons) is automatically determined based on the color for optimal contrast. |

## System bars JSON template

Use the following template as a reference for defining a custom background color for the application status bar and navigation bar:

```javascript
{
    "preferences": {
        "global": [{
            "name": "StatusBarBackgroundColor",
            "value": "<#RRGGBB>"
        },
        {
            "name": "NavigationBarBackgroundColor",
            "value": "<#AARRGGBB>"
        }],
        "android": [{
            "name": "AndroidEdgeToEdge",
            "value": "<boolean>"
        },
        {
            "name": "EdgeToEdgeGlyphTheme",
            "value": "<dark|light>"
        }]
    }
}
```

## Cordova runtime JavaScript API

| API | Supported Platforms | Notes |
| --- | --- | --- |
| window.OSNavigationBar.setNavigationBarColor | Android | Sets the background color behind the navigation bar when an Android app isn't in EdgeToEdge mode |
| window.statusbar.setBackgroundColor | Android | Sets the background color behind the status bar when an Android app isn't in EdgeToEdge mode |

## Examples

### Status bar using app primary color

If `StatusBarBackgroundColor` is not set, the status bar automatically uses your app's primary color with appropriate text styling for optimal contrast.

No extensibility configuration is required for this default behavior.

### Status bar with a custom color

```javascript
{
    "preferences": {
        "global": [{
            "name": "StatusBarBackgroundColor",
            "value": "#AF9200"
        }],
        "android": [{
            "name": "AndroidEdgeToEdge",
            "value": "False"
        }]
    }
}
```

## Safe area inset support {#safe-area-inset-support}

To ensure your app content does not overlap with system UI elements such as the status bar, camera notch/cutout and navigation bar, the following custom CSS variables are available on both Android and iOS to expose the safe area insets:

```css
--safe-area-inset-bottom
--safe-area-inset-left
--safe-area-inset-right
--safe-area-inset-top
```

These variables report the value `0` under the following scenarios:

1. `AndroidEdgeToEdge` preference is set to `True` -- all variables return `0`

Due to some quirks on older Android versions it is recommended to use injected variables with the standard [MDN environment variables](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/env#parameters) as a fallback:

```css
var(--safe-area-inset-bottom, env(safe-area-inset-bottom))
var(--safe-area-inset-left, env(safe-area-inset-left))
var(--safe-area-inset-right, env(safe-area-inset-right))
var(--safe-area-inset-top, env(safe-area-inset-top))
```

**Example:**

```css
.your-class {
    margin-top: calc(var(--space-base) + var(--safe-area-inset-top, env(safe-area-inset-top)));
}
```

For the best results, ensure OutSystemsUI / MobileUI is updated to the latest version.
