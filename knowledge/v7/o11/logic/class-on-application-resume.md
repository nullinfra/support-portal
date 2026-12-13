---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/system_events/on_application_resume/"}]
---

# On Application Resume

Applies only to Mobile Apps.

Action to be executed when the application is returning from background to foreground (in the home module only). Can be used for validating application state when resuming (e.g. checking for network availability).

To add this action to a Mobile app do the following:

1. In the home module of your app, open the **Logic** tab.

1. Right-click the "Client Actions" node in the tree and select **Add System Event** > **On Application Resume**.

## Properties

| Name | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- |
| Description | Text that documents the element. | | | Useful for documentation purpose.; The maximum size of this property is 2000 characters. |
