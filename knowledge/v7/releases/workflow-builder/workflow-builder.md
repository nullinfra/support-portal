---
type: Release Note
sources: [{resource: "https://success.outsystems.com/support/release_notes/workflow_builder/"}]
---

# Workflow Builder

## Workflow Builder 1.10.2

Released on Aug 3, 2021

### New in Workflow Builder 1.10.2

- Improved the error handling by adding self-service error codes.

### Bug Fixing

- Fixed an issue that prevented the app from being generated with success when the activity had fields associated and both names in conjunction exceeded 50 characters.

## Workflow Builder 1.10.1

Released on June 2, 2021

### New in Workflow Builder 1.10.1

- Added a description to the case field page to help users understand what is the goal of the "Add fields" section.
- In the Manual Task dialog, removed the Add fields button.
- In the Email preview, replaced the eye icon by an edit icon and improved the tooltip text.
- Improved the look and feel of the header of Workflow Builder.
- Improved the copy of the Timeline an Action Note dialog in the detail screen of generated apps.
- Improved the look and field of the Post to Timeline button in the detail screen of generated apps.

### Bug Fixing

- Fixed an issue in generated apps related with the spinner animation shown when an action is executed in the context of a task.
- Fixed an issue that prevented users from re-logging in after they had logged in and then used the back button of the browser.

## Workflow Builder 1.10.0

Released on May 24, 2021

### New in Workflow Builder 1.10.0

- Cancel a Request (generated application)
  - The Requester now has the option to cancel a request. However, this option is only possible while the request is not assigned to a user and the task details have not been opened. Once a request is assigned and opened, it cannot be canceled.
- Allow tasks to be assigned to the Requester during the process workflow.
  - Enable a manual task to automatically assign the request to the Requester.
- Workflow Builder generated apps now use Case Management framework 1.5.0.
  - The generated app now uses the new search APIs for the Case_GetCases, Case_GetCasesByActivity, and Case_GetActivities (instead of the deprecated ones).
- Email preview: Increased hover area for the eye icon.
- Trigger and form page: Trigger screen is hidden when Setup form is clicked and during the loading time.
- Setup widget removed from the Successful registration screen.

## Workflow Builder 1.9.1

Released on Apr 19, 2021

### New in Workflow Builder 1.9.1

- Now, manual tasks in parallel flows are created with a "Done" action instead of "Approve" and "Reject" actions.
- Improved the visibility of how field information regarding if it was filled in by the user is stored on the generated app.

### Bug Fixing

- Fixed a bug that sometimes caused the publishing of an app to fail while adding a file field type to a form.

## Workflow Builder 1.9.0

Released on Apr 6, 2021

### New in Workflow Builder 1.9.0

- You can now use parallel flows to model multiple paths where activities are executed in parallel.

## Workflow Builder 1.8.0

Released on Mar 8, 2021

### New in Workflow Builder 1.8.0

- From now on you can add multiple checkbox and email form fields to an app's form.
- Workflow Builder generated apps now use Case Management framework 1.2.0.

## Workflow Builder 1.7.0

Released on Feb 23, 2021

### New in Workflow Builder 1.7.0

- You can now customize the email notifications you want to send to requesters and/or operators of your apps by changing basic formatting options and editing your email's text with dynamic text fields.
- Now you can check the "What's new" dialog to learn about and vote on the latest features added to Workflow Builder.

### Bug Fixing

- Fixed an issue that occurred on generated that used a "Go to" pointing to the "Form submission". The issue caused requests that went back to the requester (form submission) to be visible to all requesters. To fix this issue in apps with this pattern, re-publish the apps.

## Workflow Builder 1.6.1

Released on Feb 10, 2021

### New in Workflow Builder 1.6.1

- Workflow Builder generated apps now use Case Management framework 1.1.2.

### Bug Fixing

- Fixed an issue that occurred when creating an app from a blank template and an icon was selected.

## Workflow Builder 1.6.0

Released on Feb 8, 2021

### New in Workflow Builder 1.6.0

- You can now preview the form screen of your app while you are adding or removing form fields.
- You can now preview the task details screen while you are adding or removing case fields from a manual task.
- Improved the mobile view of the request list screen of generated apps.
- Added roles for the human activities within the process built on generated apps.

## Workflow Builder 1.5.0

Released on Jan 19, 2021

### New in Workflow Builder 1.5.0

- You can now see a preview of the data you are collecting from an Entity using “Preview data“ in the “Database entity” field type.
- Improved the experience of configuring “Conditions”. You can now visually understand within the condition which fields are form fields and which fields are internal case fields.

## Workflow Builder 1.4.0

Released on Dec 14, 2020

### New in Workflow Builder 1.4.0

- You can now use OutSystems Entities in Workflow Builder. This allows Workflow Builder users to reuse existing data in their OutSystems environment during the development process, by using the type "Database entity" in forms.
  To reuse OutSystems Entities, you need to work with the OutSystems Platform Server version 11.9 or higher. You need to request this feature to the product team to use it. Contact your CSM or send an email to [cm.eap@outsystems.com](mailto:cm.eap@outsystems.com).
- You can now use conditional fields in the forms of generated apps, allowing you to add fields that are visible depending on other fields' answers.
- Now, unless an app is "Converted to Service Studio", deleting the app in Workflow Builder also deletes the app published in your environment. Deleting an app that is "Converted to Service Studio" in Workflow Builder doesn't delete the app published in your environment.
- Improved error messages when an application fails to publish, with a more detailed explanation of the issue and how to solve it.
- Workflow Builder generated apps now use Case Management framework 1.1.1.

## Workflow Builder 1.3.0

Released on Nov 16, 2020

### New in Workflow Builder 1.3.0

- Workflow Builder apps now use Case Management framework 1.1.0.
- Now, end users with the admin role can filter requests using the new in error toggle in Workflow Builder apps.

## Workflow Builder 1.2.0

Released on Nov 02, 2020

### New in Workflow Builder 1.2.0

- Now, you can start an app from an app template. The following templates are now available: New Initiative Request, Approval Request, and Issue Report.
- Now, the label of form fields can have up to 100 characters.
- Now, generated apps automatically trim white spaces from the start and end of text fields.

## Workflow Builder 1.1.0

Released on Oct 22, 2020

### New in Workflow Builder 1.1.0

- From now on, you can conditionally assign manual tasks to different groups based on assignment rules.

### Bug Fixing

- Fixed an issue that prevented end users from accessing and using apps published by Workflow Builder in environments using Platform Server release 11.7.2 and 11.7.3.

## Workflow Builder 1.0.1

Released on Oct 8, 2020

### New in Workflow Builder 1.0.1

- You can now set up the administrator role for apps created with Workflow Builder. End users with the admin role can see every request created, and reassign tasks.
- You can now check the current version of Workflow Builder, the release date, and the release notes by accessing the About screen.
- You can now use the OutSystems hub to navigate to other OutSystems tools, like LifeTime or Users.
- Workflow Builder apps now use Case Management framework 1.0.1.

### Bug Fixing

- Fixed an issue that prevented publishing apps that used reserved form field names, like "client" or "user".

## Workflow Builder 1.0.0

Released on Aug 24, 2020

### New in Workflow Builder 1.0.0

- Design the workflow model that fits your business process, using the easy-to-use interface. With Workflow Builder you can design workflows that are triggered by a form.
- Build the form that meets your business process needs, by adding the form fields you need from a predefined list of fields.
- Set manual tasks, conditions, workflow status, and additional fields operators will need to manage each new request.
- Assign a group of users to manage manual tasks. They can use the workflow app to manage requests throughout at every step. Workflow Builder will create those groups within OutSystems Users. As with any OutSystems app, user groups must be managed–if you'd like to use the "Requester's manager" capability, it needs to be [configured during the Workflow Builder setup](https://success.outsystems.com/Documentation/Workflow_Builder/How_to_set_up_Workflow_Builder).
- Send email notification to end users, using the prebuilt templates.
- Publish your app directly from Workflow Builder to your Development environment, and immediately test it.
- Edit the workflow and form fields as many times as you need, until you’re done. Workflow Builder creates two sample users so you can test the app from different users perspectives.
- Expand app development outside of IT . Multidisciplinary teams can work together and be more productive while addressing their specific app needs. [Learn how to set up the right governance](https://success.outsystems.com/Documentation/Workflow_Builder/How_to_set_up_Workflow_Builder/How_to_set_up_the_users_governance_model).
- Check the [Workflow Builder docs](https://www.outsystems.com/goto/workflow-builder-docs "https://www.outsystems.com/goto/workflow-builder-docs") for more guidance.

# Workflow Builder
