---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/the_asset_cannot_contain_bpts/"}]
---

# The Asset cannot contain BPTs

Business Process Technology (BPT) enables you to define and execute business processes within the applications. [BPT processes](https://success.outsystems.com/documentation/11/developing_an_application/use_processes_bpt/) are sequences of activities that build the workflow of a process, which is executed in the background. BPT is useful for implementing workflows that involve system-to-system or human-to-system interactions, and it allows for activities to run in parallel, providing flexibility in how business processes are managed and executed.

## How to solve

If you are only preparing your code for the conversion, at present, OutSystems recommends not making any changes to O11 BPTs. OutSystems is working on conversion automation capabilities to map existing O11 BPTs to ODC Workflows.

This pattern isn't supported yet.

To proceed with the conversion of other ODC assets without BPT, ensure the O11 modules with findings for this code pattern aren't mapped to any ODC assets.
