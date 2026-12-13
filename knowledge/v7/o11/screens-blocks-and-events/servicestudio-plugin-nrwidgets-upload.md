---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/designing_screens/upload/"}]
---

# Upload

The Upload widget lets users browse and select a local file, which you can then upload to the server.

Notes:

* Users can drag a file to the Upload widget in most **modern browsers**. However, they can't do it in Internet Explorer 11, as that browser doesn't support drag-and-drop.
* The widget can handle files up to 250MB. Larger files might not be loaded properly and end up empty with a file size of 0 bytes.
* Applies to mobile apps. Starting with [MABS 11.1](https://success.outsystems.com/support/release_notes/mobile_apps_build_service_versions/mabs_11_release_notes/#mabs-version-11-1), the Upload widget no longer captures media from the device camera by default on Android devices. Add a property **capture** with the value **environment** to enable media capture. This applies when **Accept** is set to **Image** or **Video**.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>File Content</td><td>Holds the file selected by the user.</td><td>Yes</td><td></td><td></td></tr><tr><td>File Name</td><td>Holds the name of the file.</td><td>Yes</td><td></td><td></td></tr><tr><td>Accept</td><td>Specifies the type of UI placeholder. The placeholder hints the expected input type.</td><td>Yes</td><td>Image</td><td>The possible values are: Image, Video, Any.</td></tr><tr><td>Mandatory</td><td>Boolean literal or expression that defines if the widget is required.</td><td>Yes</td><td>False</td><td></td></tr><tr><td>Style Classes</td><td>Specifies one or more style classes to apply to the widget. Separate multiple values with spaces.</td><td></td><td>"upload"</td><td>When Accept has the value Image, an additional class 'upload-image-withoverlay' is added to this property.</td></tr><tr><th colspan="5">Attributes</th></tr><tr><td>Property</td><td>Name of an attribute to add to the HTML translation for this element.</td><td></td><td></td><td>You can pick a property from the drop-down list or type a free text. The name of the property will not be validated by the platform.<br/><br/>Duplicated properties are not allowed. Spaces, " or ' are also not allowed.</td></tr><tr><td>Value</td><td>Value of the attribute.</td><td></td><td></td><td>You can type the value directly or write expressions using the Expression Editor.<br/><br/>If the Value is empty, the corresponding HTML tag is created as property="property". For example, the nowrap property does not require a value, therefore nowrap="nowrap" is added.</td></tr></tbody></table>

## Events

| Name | Description | Mandatory | Observations |
| --- | --- | --- | --- |
| On Change | Screen action to be executed or a screen to navigate to when the value of the element changes. | | |
| Transition | Transition effect applied when navigating to another screen. | | By default defined at module level. |
| Event | JavaScript or custom event to be handled. | | |
| Handler | JavaScript event handler. | | |

## Runtime properties

| Name | Description | Read Only | Type | Observations |
| --- | --- | --- | --- | --- |
| Id | Identifies the widget instance at runtime (HTML 'id' attribute). You can use it in JavaScript and Extended Properties. | Yes | Text | |
| Valid | False when required inputs are not present or the input value does not comply with the defined data type. You can override this property value when performing custom validations. | | Boolean | |
| ValidationMessage | Message describing the built-in validation constraints not satisfied when 'Valid' is False. You can override this property value when performing custom validations. | | Text | |

## Accessibility – WCAG 2.2 AA compliance {#accessibility}

From Platform Server 11.43.0, [enable built-in WCAG 2.2 AA compliance](intro--product-accessibility.md#enable-widgets) to ensure this widget complies with WCAG 2.2 AA accessibility standards. No further changes are required. If you customize the widget, validate your implementation to confirm it still meets accessibility requirements.
