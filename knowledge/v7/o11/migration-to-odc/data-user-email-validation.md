---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/documentation/11/outsystems_11_to_odc_conversion/o11_to_odc_conversion_patterns/user_email_validation/"}]
---

# User email validation

This pattern identifies end users in the assessed environment with duplicate email addresses or no email defined.

## How to solve

You must solve this pattern in the O11 source environment before proceeding with the data migration to ODC.

### Solve in O11

Ensure that all active and inactive end users of the OutSystems 11 apps you want to convert have a valid and unique email address defined in the data source environment. Otherwise, you can’t proceed with the data migration to ODC.

Follow these steps to fix the end users' email addresses:

1. In the [Users app](../identity-users-security/accessing-users.md), export your end users to an Excel file.

1. Identify the users with empty or duplicate email addresses.

1. Go back to the Users app and add or modify the identified users to ensure their email addresses are valid and unique.

The Conversion Assessment Tool identifies this pattern for you and provides you with a JSON-format file containing the users with duplicate or empty email addresses.
