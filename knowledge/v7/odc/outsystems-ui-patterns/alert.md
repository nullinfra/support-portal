---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/user_interface/patterns/content/alert/"}]
---

# Alert

Applies to the OutSystems UI framework only.

You can use the Alert UI Pattern to highlight and display important information, errors, or warnings.

**How to use the Alert UI Pattern**

1. In ODC Studio, in the Toolbox, search for `Alert`.

    The Alert widget is displayed.

1. From the Toolbox, drag the Alert widget into the Main Content area of your application's screen.

1. Select the MessageText placeholder, and enter the Alert message you want to display.

1. On the **Property** tab, set the **AlertType** property. In this example, the alert type is set to error which changes the message to display in red.

After following these steps and publishing the app, you can test the pattern in your app.

## Properties

| **Property** | **Description** |
| ---------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AlertType (Alert Identifer): Mandatory | Select the type of alert. the predefined options are:

<ul><li>Error</li><li>Info</li><li>Success</li><li>Warning</li></ul>
Examples

<ul><li>_Entities.Alert.Warning_ - Displays a yellow warning message.</li><li>_Entities.Alert.Info_ - Displays a blue information message.</li></ul> |
| ExtendedClass (Text): Optional | Adds custom style classes to the Pattern. You define your custom style classes in your application using CSS.

Examples

<ul><li>Blank No custom styles are added (default value).</li><li>"myclass" Adds the ``myclass`` style to the UI styles being applied.</li><li>"myclass1 myclass2" - Adds the ``myclass1`` and ``myclass2`` styles to the UI styles being applied. </li></ul>You can also use the classes available on the OutSystems UI. |
