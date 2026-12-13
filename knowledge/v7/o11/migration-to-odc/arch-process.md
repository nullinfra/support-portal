---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/asset_consuming_a_process/"}]
---

# Asset consuming a Process

In ODC, business processes are available as [workflows](https://success.outsystems.com/documentation/outsystems_developer_cloud/building_apps/about_business_processes/workflows_in_odc/), which have a different architecture and may still have limited support when compared to [O11 BPTs](../workflows-and-bpt/intro--product-processes.md).

Thus, currently, ODC Assets can't consume Processes.

## How to solve

You must solve this pattern in O11, before proceeding with the code conversion to ODC.

### Solve in O11

If you are only preparing your code for the conversion, at present, OutSystems recommends not making any changes to O11 BPTs. OutSystems is working on conversion automation capabilities to map existing O11 BPTs to ODC Workflows.

To unblock the conversion of this ODC asset, you can consider one of the following:

* Replace the Process consumption with a placeholder Action. Once it's possible to automatically convert O11 BPTs to ODC Workflows, you'll be able to convert the missing Processes and BPT functionality.

* In the Producer app, create a REST Expose that wraps the Process. Then, in the consumer asset, replace the Process consumption with a Consume REST that consumes the Process REST Expose.
