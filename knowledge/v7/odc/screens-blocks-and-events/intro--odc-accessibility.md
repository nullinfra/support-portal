---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/user_interface/accessibility/"}]
---

# Accessibility

Applies to Mobile Apps and Web Apps using **OutSystems UI** framework

To ensure the availability of accessible apps that everyone can use is crucial for ethical, practical, and often legal reasons. OutSystems has developed user interface (UI) features with accessibility in mind, allowing you to create apps that comply with the [Web Content Accessibility Guidelines](https://www.w3.org/TR/WCAG21) (WCAG). Additionally, you have the flexibility to tailor both the UI and app logic to meet your specific accessibility goals.

A general recommendation is to start thinking about accessibility **early in the development phase**, test often, identify the issues, and fix the issues or provide workarounds. In this document, you can find some techniques for meeting your accessibility needs.

Here are some guidelines to consider for meeting your accessibility needs:

1. Ensure that your app meets the basic accessibility requirements. For more information, refer to [Enable the built-in accessibility features](#enable).

1. Early in development, test your app against the accessibility success criteria for the level you are targeting and fix the issues. For more information, refer to [Testing and fixing accessibility issues](testing-fixing-accessibility-issues.md).

1. Pay close attention to complex interactions and dynamic content. Fix the critical issues immediately. Use ARIA to provide more information to the assistive technology tools and improve the structure of your pages. For more information, refer to [ARIA roles and attributes](../identity-users-security/aria-roles-and-attributes.md).

1. Refer to [UI patterns accessibility](ui-patterns-accessibility-reference.md) for specific notes about patterns you may be using on a page.

OutSystems UI is often updated to support more accessibility features. For more information, refer to the OutSystems UI release notes in Forge.

## Accessibility Conformance Report

The Accessibility Conformance Report (ACR) documents how web apps using OutSystems UI conform to the WCAG 2.2 Level A and AA, using the Voluntary Product Accessibility Template (VPAT) format. Refer to the latest [OutSystems UI Accessibility Conformance Report](https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/user_interface/accessibility/) for the full conformance details.

## Enable the built-in accessibility features {#enable}

OutSystems has many built-in accessibility features, such as creating applications with the right contrast ratio, focus, and skip-to-content settings. To develop accessible apps, you must activate the accessibility feature. In that case, you may need specific customization and development, covered in [ARIA roles and attributes](../identity-users-security/aria-roles-and-attributes.md) and [UI patterns accessibility](ui-patterns-accessibility-reference.md).

To enable the built-in accessibility features for UI patterns, do the following steps in ODC Studio:

1. Go to **UI Flows** and click on **Layouts**
1. Expand the layout you're using.
1. Select the **EnableAccessibilityFeatures** input parameter.
1. On the parameter properties, set the **Default Value** to **True**.

By setting the **EnableAccessibilityFeatures** to true, you activate the following features for all screens using the layout:

* **Focus states** - allows you to set and highlight the focus on the current element.

* **Skip to content** - allows the user to skip the navigation elements on the screen, and tab directly to the content.

* **Accessible links** - generates links with high color contrast

* **Enhanced contrast** - allows displaying the content on the screen using a contrast ratio perceivable to people with visual impairments.

## Page title

Screen readers use page titles to inform users of the name of the page they're on. To define the page titles for accessibility, do the following steps:

1. On the **Interface** tab, go to **UI Flows**
1. Select the screen to add the title from the list of screens
1. On the **Properties**, enter the screen title (for example, "Main page") in the **Title** field.

The default page title of the log-in page is blank. Navigate to **UI Flows** > **Common** > **Login** and enter the title.

## Page language settings for screen readers

The locale of the app defines the language of the page. For more information, refer to [Multilingual apps](intro--odc-multilingual.md).

## Image text alternatives

Image text alternatives, also known as alt text or alternative text, is a string of text that describes what's in the image. Adding image text alternatives allows screen readers to read the description of the images.

To add an alternative text for an image, do the following:

1. Select your image, and go to the **Properties**.
1. In the **Attributes** section, create an **alt**.
1. Enter the description. When an image is for decorative purposes, set **alt=""**.

After adding alt-text to an image, you can test the image text alternatives using a screen reader.

## Text headings

Text headings are a valuable visual aid for users to understand the page structure. Incorporating varying text sizes, especially larger ones, enhances visual guidance on the page and benefits users with cognitive disabilities. Moreover, text-to-speech readers rely on headings to assist users in navigating through a page.

To ensure proper content organization within your app, establish a clear heading structure. Add [a heading element](https://www.w3.org/WAI/tutorials/page-structure/headings/), for example, **h1**, by enclosing the text in the HTML widget and specifying **h1** as the tag.

To set the text headings, do the following steps:

1. On the toolbox, search for the **HTML Element** widget (1)
1. Drag it to the screen (2).
1. To add an **h1** element to the screen, go to the **HTML Element** widget properties, and in the **Tag** field (3), enter **h1**.
1. Enter some text into the HTML Element.
1. Check the widget structure to verify that the text is within the **h1** element (4).

On setting the headings, you can test them using a screen reader.

## Text color contrast

By default, OutSystems UI provides the correct text contrast ratio to comply with the color contrast accessibility requirements. The built-in accessibility features once turned on, improve the contrast. If you edit the colors in your app, make sure the contrast is still valid by referring to the [minimum contrast criteria](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum).

## Text spacing

Improve the text readability by letting the users increase the text spacing in your application. To increase the text spacing, create an action that runs the accessibility **ToggleTextSpacing** action

To increase the text spacing, do the following:

1. In your app screen, select the page element that triggers the increased text spacing. For example, a button.

1. To create a new client action, in the **Events** section of the **Properties**, go to the **OnClick** event and select **(new client action)**.

1. Set the action name as **TextSpacing**, for example.

1. On the **Logic** tab, click on **OutSystemsUI**
1. Click on the **Accessibility** Client Actions folder.
1. Drag the **ToggleTextSpacing** action into the flow.

## Form labels

Labels provide captions to the input fields, describing the information requested from the user. You have to bind the Label widget to inputs in forms to allow screen readers to read each input field caption.

To bind labels with the forms fields, do the following steps:

1. Select the **Label** widget in the preview (1)
1. On the **Properties**, go to the **Input Widget** drop-down, and select the widget to associate the label (2).
1. To see a demo of a form, create a screen based on a **Detail** Screen Template.

 On binding labels with form fields, you can test reading the input field captions using a screen reader.

Use the `aria-labelledby` attribute for more control when setting up relationships between objects and their text labels. For more information, refer to [Examples of ARIA](../identity-users-security/aria-roles-and-attributes.md#examples-of-aria).

## Form validation on screen readers

To learn how to signal to screen readers and users that the form isn't valid, refer to the example in [Set ARIA dynamically](../identity-users-security/aria-roles-and-attributes.md#set-aria-dynamically).

## Highlighting selected elements

To enable the built-in accessibility features provides a visual indicator for selectable items on the page. As the user moves between various selectable elements using the tab key, they see the currently selected item as highlighted.

### Selecting an element with the SetFocus action

You can explicitly select an element by using the **SetFocus** action. For example, you can highlight an input field when a user enters a page that contains a form.

To explicitly select an element on a screen, do the following steps:

1. On the **Interface** tab, select the screen that contains the widget you want to highlight and open it.
1. On the screen **Properties**, go to **Events**, and select the **OnReady** action from the drop-down menu. The **OnReady** action logic opens.
1. On the **Logic** tab, click on **OutSystemsUI** and open the **Accessibility** Client Actions folder.
1. Select the **SetFocus** action and drag it into the logic, as shown in the figure below.
1. On the **Properties**, go to **WidgetId** and select the Id of the widget you want to highlight.

After following these steps and publishing, you can test the highlighting of the element.

## Skipping to specific content on a page

By default, text readers skip repetitive elements, such as headers and menus, and jump to the main content of a page for reading it. You might want text readers to skip to a specific page section other than the main content.

To change the default main container, do the following steps:

1. On the **Interface** tab, go to **UI Flows** and expand the **Layouts**.
1. Select and expand the layout you're using.
1. Double-click the **SkipToContentOnClick** action.
1. Select the **SkipToContent** node in the flow and edit the **TargetId** in the action properties.

You must enter the name in the widget properties before you can use that widget in the **SkipToContent** action. For example, if you name your element **MainContent**, the identifier is **MainContent.Id**.

The default content Container is the **MainContentWrapper**. To find it, go to **UI Flows** > **Layouts**, and click on the layout you use in your app.

To find the **SkipToContent** action, go to **Logic** > **OutSystemsUI** > **Accessibility**.
