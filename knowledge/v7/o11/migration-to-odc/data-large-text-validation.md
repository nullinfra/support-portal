---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/large_text_validation/"}]
---

# Large text validation

This pattern identifies an entity in the assessed environment with a **Text** data type record exceeding 100 000 000 characters in length, which is the maximum allowed length for text data migration using the [conversion tool](https://www.outsystems.com/tk/redirect?g=8073a9f1-f82c-4c11-991f-248ae59b09a9).

## How to solve

You must solve this pattern in the O11 source environment before proceeding with the data migration to ODC.

### Solve in O11

If you are only preparing for the migration, at present, OutSystems recommends not making any changes to your data. OutSystems is working on automation capabilities to migrate text data with length greater than 100 000 000 characters.

To proceed with the migration of your OutSystems 11 apps, move the text data exceeding 100 000 000 characters to an external repository (for example, Amazon S3, or Azure Blob Storage). Otherwise, you can’t proceed with the data migration to ODC.
