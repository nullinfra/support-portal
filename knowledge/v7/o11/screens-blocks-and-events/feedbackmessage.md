---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_apis/javascript_api/feedbackmessage/"}]
---

# FeedbackMessage

Applies to Mobile Apps and Reactive Web Apps only

Display personalized feedback messages when using the [JavaScript element](intro--product-mobile.md).

## Summary

|Function|Description|
|---|---|
|[closeFeedbackMessage](feedbackmessage.md#closefeedbackmessage)|Closes the FeedbackMessage that is currently open.|
|[showFeedbackMessage](feedbackmessage.md#showfeedbackmessage)|Shows a FeedbackMessage with a specified message. You can enable HTML encoding, add CSS classes, and set the behavior on click.|

## Functions

### closeFeedbackMessage

**closeFeedbackMessage(): void**

Closes the FeedbackMessage that is currently open.

Returns: void

### showFeedbackMessage

**showFeedbackMessage(message: string, messageType: FeedbackMessageType, [encodeHTML: boolean = true], [extraCssClasses: string], [closeOnClick: boolean = true], [onClick: function]): void**

Shows a FeedbackMessage with a specified message. You can enable HTML encoding, add CSS classes, and set the behavior on click.

Example:

```javascript
// prevent feedback message's default close-on-click behavior
$public.FeedbackMessage.showFeedbackMessage("Your data has been submitted.", 1, true, "", false);
```

Parameters:

* **message**: string
 Message to be displayed.
* **messageType**: FeedbackMessageType
 Type of feedback message to show (0 = Info, 1 = Success, 2 = Warning or 3 = Error).
* (Default value) **encodeHTML**: boolean (default: true)
 Whether to escape HTML characters (default is `true` so the message is treated as text).
* (Optional) **extraCssClasses**: string
 Whitespace-separated class names to be added to the feedback message container to customize the appearance of the message.
* (Default value) **closeOnClick**: boolean (default: true)
 When `true`, indicates that the message box will be closed when the user clicks on it.
* (Optional) **onClick**: function
 Function to be executed whenever the feedback message is clicked.

Returns: void
