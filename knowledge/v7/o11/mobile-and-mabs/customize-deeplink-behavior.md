---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/deploying_apps/mobile_apps_packaging_and_delivery/customize_your_mobile_app/customize_deeplink_behavior/"}]
---

# Customize Deeplink Behavior

Applies only to Mobile Apps built with MABS 9 or newer.

Prior to MABS 9, all deeplinks that were handled by a mobile app caused a reload of the page. In MABS 9 this behavior was changed, and deeplinks trigger a screen navigation instead.

## Customizing the behavior

This behavior can be changed by using the `DeepLinksHandlerType` preference in the [extensibility configurations](extensibility-configurations-json-schema.md). The preference can have 4 different values:

* `default`: performs a screen navigation to the URL _(the default behavior)_
* `event`: fires an event to the `OSDeepLinksHandlerChannel` _(does not navigate)_
* `function`: calls the `handleOpenURL` function _(does not navigate)_
* `legacy`: loads the URL in the webview directly, which performs a page reload _(the behavior from MABS 8 and earlier)_

Example using `function`:

```
{
    "preferences": {
        "global": [
            {
                "name": "DeepLinksHandlerType",
                "value": "function"
            }
        ]
    }
}
```

In order to use the `event` and `function` options, the specific handler must be defined in a script that's loaded by the app module.

Example for `event`:

```
var channel = cordova.require("cordova/channel");
if (channel) {
    channel.OSDeepLinksHandlerChannel.subscribe(function (url) {
        ...
    });
}
```

Example for `function`:

```
window.handleOpenURL = function (url) {
    ...
}
```

## Distribution

To make this change available for the users, [publish and generate a new mobile application](intro--product-generate-distribute-mobile-app.md) and distribute it.
