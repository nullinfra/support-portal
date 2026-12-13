---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/building_apps/user_interface/patterns/using_traditional_web_patterns/responsive/move_on_device/"}]
---

# Move on Device

Applies only to Traditional Web Apps.

You can use the Move on Device UI Pattern to define the placement of information depending on the device.

**How to use the Move on Device UI Pattern**

1. In Service Studio, in the Toolbox, search for `Container`.

    The Container widget is displayed.

    If the UI widget doesn't display, it's because the dependency isn't added. This happens because the Remove unused references setting is enabled. To make the widget available in your app:

    1. In the Toolbox, click **Search in other modules**.

    1. In **Search in other Modules**, remove any spaces between words in your search text.

    1. Select the widget you want to add from the **OutSystemsUIWeb** module, and click **Add Dependency**.

    1. In the Toolbox, search for the widget again.

1. From the Toolbox, drag the Container widget into the Main Content area of your application's screen.

1. On the **Properties** tab, enter the container name.

1. Repeat steps 2 and 3 for as many containers as you need in your app.

1. From the Toolbox, drag the Move on Device widget into the Main Content area of your application's screen.

1. Add the required content to the Move on Device widget.

    In this example, we add an image by dragging the Image widget into the Move on Device widget and selecting an image from the sample OutSystems UI images.

1. To define where the image appears depending on the device, select the Move on Device widget, and on the **Properties** tab, set the PhoneWidgetId and TabletWidgetId properties.

After following these steps and publishing the module, you can test the pattern in your app.

## Properties

| Properties | Description |
|---------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| PhoneWidgetId (Text): Optional | Target container that displays this widget on phones. Examples <ul><li>Container1.Id - The content appears in this container when viewed on a phone</li></ul> |
| TabletWidgetId (Text): Optional | Target container that displays this widget on tablets.Examples <ul><li>Container2.Id - The content appears in this container when viewed on a tablet</li></ul> |
