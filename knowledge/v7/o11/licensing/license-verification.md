---
type: Policy
sources: [{resource: "https://success.outsystems.com/support/enterprise_customers/licensing/manage_and_upgrade/license_verification/"}]
---

# License verification

## What is the license verification process?

The license verification process allows customers to manually upload license consumption information to OutSystems using the Customer Portal.

License verification is for customers with self-managed environments using production servers that do not automatically communicate telemetry to OutSystems due to their network setup. This online verification site allows the secure transfer of usage data. As stated in the section entitled Secure Remote Verification in [OutSystems Subscription Agreement](https://www.outsystems.com/legal/subscription-compliance-terms/), customers are intended to complete their compliance verification once per calendar quarter.

[This article](https://success.outsystems.com/documentation/11/setup_and_maintain_your_outsystems_infrastructure/setting_up_outsystems/outsystems_network_requirements/) details the ports you must open to enable automatic telemetry communication.

## How do I download the license verification file for my production server?

You can download the license verification file for a production service by doing the following:

1. Open **Service Center** for your production server, with Administrator rights.
1. In Service Center, go to **Administration** and then **Licensing**.
1. From the **Licensing** menu, select **Audit License** option as shown in the image below:

    A file with the name `OutSystems.Audit.txt` is downloaded.

1. Access your **Customer Portal** and **upload** the file in the **License Verification** panel:

Make sure you download the file from the production server with the same activation code you want to verify in the Customer Portal.

After you upload the file, the Customer Portal will validate and securely register the license consumption information. You can track the history of all the license verification files you uploaded to the Customer Portal in the **Upload History** tab above.
