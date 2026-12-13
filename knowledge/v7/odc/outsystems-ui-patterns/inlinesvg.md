---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/user_interface/patterns/utilities/inline_svg/"}]
---

# Inline SVG

Applies to the OutSystems UI framework only.

You can use the Inline SVG UI Pattern to change fill and stroke properties or animate the SVG paths.

## How to use the inline SVG UI pattern**

1. In ODC Studio, in the Toolbox, search for `Inline SVG`.

    The Inline SVG widget is displayed.

    If the UI widget doesn't display, it's because the dependency isn't added. This happens because the Remove unused references setting is enabled. To make the widget available in your app:

    1. In the Toolbox, click **Search in other modules**.

    1. In **Search in other Modules**, remove any spaces between words in your search text.

    1. Select the widget you want to add from the **OutSystemsUI** module, and click **Add Dependency**.

    1. In the Toolbox, search for the widget again.

1. From the Toolbox, drag the Inline SVG widget into the Main Content area of your application's screen.

1. On the **Properties** tab, in the **SVGCode** property, set your SVG code.

    In this example, we enter the following:

    ``""``

After following these steps and publishing the app, you can test the pattern in your app.

Using the example above, the results are as follows:

## Properties

| Property | Description |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SVGCode (Text): Optional | SVG markup code that is appended onto the HTML. |
| ExtendedClass (Text): Optional | Adds custom style classes to the Pattern. You define your custom style classes in your application using CSS. Examples <ul><li>Blank - No custom styles are added (default value).</li><li>"myclass" - Adds the ``myclass`` style to the UI styles being applied.</li><li>"myclass1 myclass2" - Adds the ``myclass1`` and ``myclass2`` styles to the UI styles being applied.</li></ul>You can also use the classes available on the OutSystems UI. |

## Accessibility – WCAG 2.2 AA compliance {#accessibility}

Starting with OutSystems UI version **2.30.0**, the **Inline SVG** is compliant with WCAG 2.2 AA accessibility standards by default. No changes or manual work are required. If you customized the pattern, validate your implementation to ensure it still meets accessibility requirements.

**For versions earlier than 2.30.0**: If you use an OutSystems UI version earlier than **2.30.0** and manually applied accessibility fixes as described below, remove the manual code added by following the steps in this section before updating to version **2.30.0**.

### Manual fix required (for versions before 2.30.0)

By default, the **Inline SVG** UI Pattern might not expose the right accessibility attributes. This can cause screen readers to misinterpret or ignore the SVG content.
Use one of the following options to ensure assistive technologies announce the SVG correctly, depending on whether it conveys information or is purely decorative.

#### Option 1: Add attributes for decorative SVG

Use this option when the SVG is purely visual and doesn't convey information.

1. In **ODC Studio**, go to the **Interface** tab.

1. Select the **Screen/Block** that uses the **Inline SVG**.

1. In the **Inline SVG** properties, under **Event Initialized**, select **New Client Action** to create a client action (E.g. 'OnSVGInit').

1. In **Initialized Action**, add a **JavaScript** node and add the following code:

```javascript
    const svgBlock = document.getElementById($parameters.WidgetId);
    if (!svgBlock) return;

    const svg = svgBlock.querySelector('svg');
    if (!svg) return;

    // Hide decorative SVGs from assistive technologies
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    ```

1. Publish the app.

#### Option 2: Add attributes for informative SVG

Use this option when the SVG conveys meaning (for example, an icon, chart, or status indicator).

1. In **ODC Studio**, go to the **Interface** tab.

1. Select the **Screen/Block** that uses the **Inline SVG**.

1. In the **Inline SVG** properties, under **Event Initialized**, select **New Client Action** to create a client action (E.g. 'OnSVGInit').

1. Add the following code, replacing the label text with something meaningful to your SVG content:

```javascript
    const svgBlock = document.getElementById($parameters.WidgetId);
    if (!svgBlock) return;

    const svg = svgBlock.querySelector('svg');
    if (!svg) return;

    // Expose as an image with an accessible name
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Balance chart");
    ```

    When you create the client action, ODC Studio automatically creates an input parameter.
    This parameter passes the **InlineSVGId** value to the action flow.

1. In the **JavaScript** node properties, set the **InlineSVGId** input parameter to the generated **InlineSVGId** value.

1. Publish the app.

#### Option 3: Make the SVG interactive

If the SVG acts as a control (for example, a link, button, or toggle), treat it as interactive.
Give it the correct role (for example, `button`), a `tabindex="0"`, an accessible name (`aria-label`), and keyboard event handlers for **Enter** and **Space** keys.

#### Result

After completing these steps, assistive technologies handle SVGs according to their purpose:

* **Decorative SVGs** are ignored by screen readers.

* **Informative SVGs** are announced with a clear accessible name.

* **Interactive SVGs** behave like standard controls, supporting focus and keyboard interaction.

Test your app to confirm that each SVG behaves as expected for users relying on assistive technologies.
