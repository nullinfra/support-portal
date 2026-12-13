---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/user_interface/patterns/numbers/rating/"}]
---

# Rating

Applies to the OutSystems UI framework only.

You can use the Rating UI Pattern to allow users rate, for example, products and services.

**How to use the Rating UI Pattern**

1. In ODC Studio, in the Toolbox, search for `Rating`.

    The Rating widget is displayed.

1. From the Toolbox, drag the **Rating** widget into the Main Content area of your application's screen.

    By default, the pattern is already prepared to work as a 5-Star rating pattern. However, you can change the icons to hearts, smiles, thumbs, or any other content.

1. On the **Properties** tab, from the **RatingValue** dropdown, enter the rating number you want displayed. In this example, we enter `3`.

1. You can customize the Rating's look and feel by setting any of the optional properties.

After following these steps and publishing the app, you can test the pattern in your app.

## Properties

| Property | Description |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| RatingValue (Decimal): Mandatory | Rating number to display. |
| RatingScale (Integer): Optional | The number of items to display. The default is 5 which means the rating is from 0 to 5. If set to 1, the item behaves as a view only element and the **IsEdit** property is automatically set to False. The maximum value is 100. If the value introduced is bigger, only 100 items are displayed. |
| IsEdit (Boolean): Optional | If True, the user can interact with the pattern. Default value is False. |
| Size (Size Identifier): Optional | The size of the rating pattern. There are 3 sizes available; small, medium, and base. Default size is Base. |
| ExtendedClass (Text): Optional | Adds custom style classes to the Pattern. You define your custom style classes in your application using CSS. Examples <ul><li>Blank - No custom styles are added (default value).</li><li>"myclass" - Adds the ``myclass`` style to the UI styles being applied.</li><li>"myclass1 myclass2" - Adds the ``myclass1`` and ``myclass2`` styles to the UI styles being applied.</li></ul>You can also use the classes available on the OutSystems UI. |
