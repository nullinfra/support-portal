---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/user_interface/patterns/interaction/date_picker/"}]
---

# Date Picker

Applies to the OutSystems UI framework only.

You can use the Date Picker UI Pattern to allow users to select a single date using a calendar. The Date Picker Pattern is based on the [flatpickr library](https://flatpickr.js.org/). For more advanced options, you can refer to this library.

In this example, the user selects a date from the calendar, the date is saved in a variable and then displayed in an input widget.

1. In ODC Studio, in the Toolbox, search for `Date Picker`.

    The Date Picker widget is displayed.

1. From the Toolbox, drag the Date Picker widget into the Main Content area of your application's screen.

    By default, the Date Picker contains an **Input** widget (type Text).

1. Create a variable by selecting the **Input** widget, and on the **Properties** tab, select **New Local Variable** from the **Variable** dropdown.

    This variable stores any value entered into or received by the Input widget.

1. Enter a name for the variable (in this example **DateTimeVar**) and select **Date Time** as the **Data Type**. This variable is used to store the date that you selected.

1. To create an **OnSelect** event for the Date Picker, on the **Properties** tab, from the **Handler** dropdown, select New **Client Action**.

1. To access the date selected by the user, create an **Assign** and set the **DatePicked** to **SelectedDateTime**.

1. You can configure the Datepicker by selecting the pattern, and on the **Properties** tab, set the relevant optional properties. For more configurations, expand the **OptionalConfigs** property.

After following these steps and publishing the app, you can test the pattern in your app.

**Result**

## Properties

| Properties | Description |
| ----------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| DateFormat (Text): Optional | Set the input date format. If empty, the date format will be the same as the server format. When using formats with time, make sure to set the **TimeFormat** property. The following are some examples:<ul><li>"DD/MM/YYYY" - 15/05/2022 </li> <li>"MM/DD/YYYY" - 05/15/2022</li><li>"DD MMM YYYY" - 15 May 2022</li><li>"DD-MMM-YYYY" - 15-May-2022</li><li>"DD.MMM.YYYY" - 15.May.2022</li><li>"MMM DDD, YYYY" - May Sun, 2022</li><li>"MMM DDD, YY" - May Sun, 22</li></ul> |
| ShowTodayButton (Boolean): Optional | If True, the **Today** button is displayed below the Date Picker. This button allows users to pick the date of the current day. If False, the **Today** Button is not displayed. The default value is False. |
| TimeFormat (DatePickerTimeFormat Identifier): Optional | Select the time format (12 or 24 hours). By default, no time is shown. |
| OptionalConfigs.InitialDate (Date Time): Optional | The initial selected date for the Date Picker. If not set, no initial date is selected. |
| OptionalConfigs.MinDate (DateTime): Optional | All days before this date are disabled. |
| OptionalConfigs.MaxDate (DateTime): Optional | All days after this date are disabled. |
| OptionalConfigs.FirstWeekDay (DatePickerWeekDay Identifier): Optional | Defines which week day is displayed first. |
| ExtendedClass (Text): Optional | Adds custom style classes to the Pattern. You define your custom style classes in your application using CSS.

Examples <ul><li>_Blank_ - No custom styles are added (default value).</li><li>"myclass" - Adds the ``myclass`` style to the UI styles being applied.</li><li>"myclass1 myclass2" - Adds the ``myclass1`` and ``myclass2`` styles to the UI styles being applied.</li></ul>You can also use the classes available on the OutSystems UI. |
