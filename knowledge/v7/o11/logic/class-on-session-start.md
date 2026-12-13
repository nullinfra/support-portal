---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/traditional_web/web_system_events/on_session_start/"}]
---

# On Session Start

Applies only to Traditional Web Apps.

The OnSessionStart action is triggered by the On Session Start system event when the Session is created or cleared. This occurs in the following situations:

* On the first request to the server
* After the [User_Login](users-api.final.md#User_Login) action runs
* After the [User_Logout](users-api.final.md#User_Logout) action runs
* After the [TenantSwitch](system-actions.final.md#TenantSwitch) action runs

If an action from a [producer module](expose-and-reuse.md) runs after one of the situations listed above, the OnSessionStart action of that producer module is also executed.

To define the logic of the OnSessionStart action in your module, click **Logic** tab > **Server Actions** > **Add System Event** > **On Session Start**.

## Properties

| Name | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- |
| Description | Text that documents the element. | | | Useful for documentation purpose.; The maximum size of this property is 2000 characters. |
