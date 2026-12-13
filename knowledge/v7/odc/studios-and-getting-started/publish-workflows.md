---
type: How-to
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/about_business_processes/implement_workflow/messages_in_workflows_publishing/"}]
---

# Messages in workflows publishing

After you implement your workflow in the ODC workflow editor, you publish it to make it available for execution. Publishing a workflow validates its configuration and deploys it to the Development stage of your ODC tenant. For more information about publishing and the asset lifecycle, refer to [Publishing your assets](../deployment-and-lifetime/publishing-your-assets.md).

You can publish a workflow in two ways:

1. By clicking the **Publish** button in the top right corner of the Workflow editor. This action validates your workflow and, if there are no errors, publishes it to the Development stage.
1. By selecting the dropdown menu next to the **Publish** button and choosing the **Publish with message** option. This allows you to add a custom message to the publish action, which can be helpful for tracking changes and providing context for other developers.

After you click on the **Publish with message** button, you are prompted to enter a custom message:

Writing a clear and descriptive message can help you and your team understand the purpose of the changes made in that revision and click **Publish** to complete the action.

## Messages in revision history

When you publish a workflow, you create a new revision of that workflow. Each revision is stored in the workflow's revision history, allowing you to track changes over time and revert to previous revisions if necessary.

If you add a custom message when you publish, the message appears in the revision history alongside the revision details. This helps you and your team understand the purpose of each revision and the changes that were made.

## Publish conflict messages {#messages-in-merge-conflicts}

When another developer publishes a revision of a workflow while you're editing it, publishing your changes causes a publish conflict. The **Publish and replace latest revision?** dialog shows the message of the newer revision, so you know what changed before you decide how to proceed. If the two revisions have no conflicting changes, you can merge both versions. For more information, refer to [Merge revisions](compare-versions.md#merge-revisions).

Similarly, when you open a workflow that has a newer published revision than your last saved session, the open-workflow conflict dialog shows the message of that newer revision.

## Compare changes before publishing {#comparing-your-changes-before-publishing}

If someone published a newer revision while you were editing, a dialog appears when you click **Publish**.

Click **Compare both versions** to open a side-by-side comparison of your version and the latest published revision before deciding whether to override, cancel, or merge both versions.

For more information, refer to [Compare revisions when publishing](compare-versions.md#compare-revisions-when-publishing).
