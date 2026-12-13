---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/11/monitoring_and_troubleshooting_apps/manage_technical_debt/getting_started_with_code_quality/getting_started_as_a_developer/"}]
---

# Getting started as a developer

AI Mentor Studio is now Code Quality.

As a developer, **Code Quality** provides you with an overview of the organization's technical debt. It also provides you with a detailed overview of the technical debt of the apps in the infrastructure that need to be fixed so that the overall technical debt score is reduced.

This guide assumes the following:

* Your infrastructure is already set up in Code Quality.

* Your IT user is already associated with Code Quality.

## Check the technical debt of the modules of an app

The apps page gives you an overview of the apps in the infrastructure that you have access to.

Each square is an app. It shows the app name and the app type.

The color of each app shows you how high or low the technical debt is in that app.

Technical debt tells you how difficult or easy it is to change and maintain an app or module.

Red means the app has high technical debt.

To get an overview of the modules of an app, double-click the app.

Selecting a module gives you detailed information on the left panel, as well as access to the module findings.

Click **Open Module findings** in order to see the causes of technical debt in the module (seen in the next section).

## Find and understand the causes of technical debt in the module

After clicking **Open Module findings** you can examine the causes of technical debt in the module.

You can filter the findings based on your team(s), a specific app, module, category, when it was analyzed, the findings status, as well as specific users.

To see details about a code pattern that causes technical debt, click **Impact**. The **Impact** information details why a code pattern creates technical debt.

To check how to resolve the code pattern, click **How to resolve**. You can also use this information to understand the effort involved in fixing a code pattern.

## Fix and resolve technical debt findings

The **Findings** section displays all of the occurrences of the code pattern. To see in which module and element each finding occurs, click the path icon.

To open **Service Studio** and navigate to the element where a code patterns occurs, click the **Open in Service Studio** icon.

Your browser may ask you to confirm that you want to open **Service Studio**. In Chrome, confirm that you want to open **Service Studio** by clicking **Open Service Studio**.

With the module open in Service Studio, an AI agent connected through OutSystems MCP explains a finding and changes the module to resolve it. By default, each change from the agent reaches the module only after you review it in the **Compare and Merge** window. For prompts that report a module's technical debt, refer to [Generate a tech debt report](../ai-and-mentor/prompt-blueprints.md#generate-a-tech-debt-report).

You can change the status of the findings individually or in bulk.

After selecting one or multiple findings, you can change the status of the findings depending on your action:

* If you fix the finding, set the status to **Already fixed**. This lets other developers in your team know it's fixed. After the next synchronization, if you have solved the finding correctly, it disappears. Otherwise, the finding reverts to **Open**.

* If you don't fix the finding because the finding is a false positive, set the status to **False positive**. After the next synchronization, the finding is not counted toward the total technical debt score.

* If you don't fix the finding, but the finding isn't a false positive, set the status to **Won't fix** and detail the reason for not fixing it. After the next synchronization, the finding is not counted toward the total technical debt score.

* To temporarily remove the finding from the total debt calculation, set the status to **Remind me later**. After the next synchronization, and during the next 30 days, the finding is not counted toward the total technical debt score.
