---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_mabs_sig_40010/"}]
---

# OS-MABS-SIG-40010

## Error message

`There are no certificates that match the provisioning profile. Make sure you include the desired certificate in the provisioning profile.`

## Cause

This error occurs when the pair certificate and provisioning profile don't match. This could happen if there's incorrect information about the certificate, the provision profile, or both.

## Impact

Users can't generate the application package.

## Recommended action

Confirm and update the certificate and provision information and make sure that they match each other.

Find more information about generating iOS mobile applications [here](https://success.outsystems.com/Documentation/11/Delivering_Mobile_Apps/Generate_and_Distribute_Your_Mobile_App/Generate_and_Publish_Your_Mobile_App_to_the_Mobile_App_Stores/Publish_Your_Mobile_iOS_Application_to_the_Apple_App_Store).

If the problem persists, create a case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-MABS-SIG-40010).
