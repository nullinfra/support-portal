---
type: Reference
sources: [{resource: "https://success.outsystems.com/documentation/11/reference/outsystems_language/logic/implementing_logic/logic_tools/run_client_action/"}]
---

# Run Client Action

Executes an action that runs logic on the client side. It's available in reactive web and mobile apps only. Dragging the tool on the action flow will open the Select Action dialogue, for selecting an existing action or creating a new action. The action will be listed in **Logic** tab, under **Client Actions**.

## Properties

| Name | Description | Mandatory | Default value | Observations |
| --- | --- | --- | --- | --- |
| Name | Identifies an element in the scope where it is defined, like a screen, action, or module. | Yes | | |
| Action | Action with logic to run on the client. | Yes | | It might be necessary to specify additional action input arguments. |
