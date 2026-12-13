---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/interfaces/navigating_in_the_application/external_site/"}]
---

# External Site

Navigates to a given URL, which can be defined during development time or runtime. During the development time the URL is entered in the **URL** property of the External Site Tool. To supply the URL dynamically you need the URL input parameter which you can create by right-clicking the External Site in the tree and selecting **Add Input Parameter**. The name `URL` of the input parameter must not change.

When constructing URLs dynamically, only input parameters should be encoded using the [EncodeURL()](../logic/builtinfunction-text.md#EncodeUrl) built-in function. The base URL itself shouldn't be encoded, as this can lead to incorrect results.

## Properties

<table><thead><tr><th>Name</th><th>Description</th><th>Mandatory</th><th>Default value</th><th>Observations</th></tr></thead><tbody><tr><td>Name</td><td>Identifies an element in the scope where it is defined, like a screen, action, or module.</td><td>Yes</td><td></td><td></td></tr><tr><td>Description</td><td>Text that documents the element.</td><td></td><td></td><td>Useful for documentation purpose.<br/>The maximum size of this property is 2000 characters.</td></tr><tr><td>URL</td><td>Site address to which to navigate.</td><td></td><td></td><td></td></tr><tr><th colspan="5">Advanced</th></tr><tr><td>Is Frequent Destination</td><td>Set to Yes to make this element visible as a quick option in Destination lists.</td><td>Yes</td><td>No</td><td>This property is only available in web apps.</td></tr></tbody></table>
