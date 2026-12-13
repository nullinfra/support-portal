---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/logic/implementing_logic/logic_tools/comment/"}]
---

# Comment

Comment is a tool that lets you add a text box with code comments for developers. Comments are handy when you need to add remarks or reminders for yourself or team members.

If you write **TODO**, **TBD**, or **REMINDER** in uppercase, the comment shows in the TrueChange&#8482; tab. You can also set **Is Reminder** of any comment to **Yes** to make it visible in the tab.

You can add links in comments by using the `a` HTML tag. For example: `This a [link to a website](https://www.example.com).`

## Properties

| Name | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- |
| Text | Text to display. The HTML **a** tag is allowed. | Yes | "Write your comment here" | |
| Is Reminder | Set to Yes to have the comment displayed as a reminder in the TrueChange tab. | Yes | No | The upper-cased keywords TODO, TBD, and REMINDER automatically set the comment as a reminder. Removing such keywords won't set `Is Reminder` to `No` |
