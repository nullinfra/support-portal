---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/use_timers/monitor_timers/"}]
---

# Monitor Timers

OutSystems logs enable you to display information for a stage, an app, or all apps. You monitor Timers manually in ODC Portal. Mentor Studio doesn't change Timer logs. After you validate a Timer that Mentor Studio creates, use the logs to confirm that the Timer runs. For the validation checks, refer to [Validate the Timer](timer-create-run.md#validate-the-timer).

Timer logs display the following:

* If a timer is running and when it started
* The last time a timer executed
* How long the action took to complete

You can sort the log list by severity and display any combination of errors, warnings, and informational messages.

To view the logs go to the ODC (OutSystems Developer Cloud) Portal and then from the left Nav panel select **Monitor** > **Logs**.

Logs also provide detail information for each message. To access the detail information for a message, click on the **message time**. The detail page opens, and you can see:

* The name of the message and the date and time it occurred
* The severity level, the app, and the user (if applicable)
* The error message
* Stack information

Toward the bottom of the page there is a list of related logs and activities. You can use this information to continue to research the root cause of the problem.

To better understand how Timers work in OutSystems, see [Use Timers](intro--odc-timers.md).
