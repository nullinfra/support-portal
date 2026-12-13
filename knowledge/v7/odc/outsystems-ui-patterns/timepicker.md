---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/user_interface/patterns/interaction/time_picker/"}]
---

# Time Picker

Applies to the OutSystems UI framework only.

You can use the Time Picker UI Pattern to allow users input a time of day in either a 24-hour or AM/PM format. The Time Picker Pattern is based on the [flatpickr library](https://flatpickr.js.org/) For more advanced options, you can refer to this library.

## How to use the Time Picker UI Pattern

1. In ODC Studio, in the Toolbox, search for `Time Picker`.

    The Time Picker widget is displayed.

1. From the Toolbox, drag the Time Picker widget into the Main Content area of your application's screen.

    By default, the Time Picker contains an **Input** widget (type Text).

1. Create a variable by selecting the **Input** widget, and, on the **Properties** tab, select **New Local Variable** from the **Variable** dropdown.

    This variable stores any value entered into or received by the input widget.

1. Enter a name for the variable (in this example **TimeVar**) and select **Time** as the **Data Type**.

1. Right-click your main screen and add another local variable.

    This variable stores the time selected by the user.

1. Enter a name for the variable (in this example **TimePicked**) and select **Time** as the **Data Type**.

1. To create an **OnSelect** event for the Time Picker, select the widget and on the **Properties** tab, from the **Handler** dropdown, select **New Client Action**.

1. To access the time selected by the user, create an **Assign** and set the **TimePicked** to **SelectedTime**.

1. You can configure the Time Picker by selecting the pattern, and on the **Properties** tab, set the relevant (optional) properties. For more configurations, expand the **OptionalConfigs** property.

After following these steps and publishing the app, you can test the pattern in your app.

## Properties

| Property | Description |
| --- | --- |
| Is24Hours (Boolean): Optional | Set to **False** to display the time in an AM/PM format. By default, the time is displayed using a 24 hour format. |
| InitialTime (Time): Optional | The initial time selected for the Time Picker. If not set, no initial time is displayed and the Time Picker starts at 12:00. |
| OptionalConfigs.MinTime (Time): Optional | Set the minimum time that can be selected. Time before the minimum time is disabled. |
| OptionalConfigs.MaxTime (Time): Optional | Set the maximum time that can be selected. Time after the maximum is disabled. |
| ExtendedClass (Text): Optional | Adds custom style classes to the Pattern. You define your custom style classes in your application using CSS. Examples <ul><li>Blank - No custom styles are added (default value).</li><li>"myclass" - Adds the ``myclass`` style to the UI styles being applied.</li><li>"myclass1 myclass2" - Adds the ``myclass1`` and ``myclass2`` styles to the UI styles being applied.</li></ul>You can also use the classes available on the OutSystems UI. |
