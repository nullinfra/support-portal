---
type: Troubleshooting Guide
sources: [{resource: "https://success.outsystems.com/support/troubleshooting/application_runtime/troubleshooting_over_the_air_upgrades/healing_resource_build_from_prebundle_failed/"}]
---

# Healing resource build from prebundle: FAILED

## What are the errors?

``Healing resource <Resource> from prebundle: FAILED``

## Where is this occurring and what does it mean?

An attempt to heal a resource is performed by falling back to the resource present in the prebundle.

There's another variant of these logs that shows healing from the web instead of from the prebundle. Depending on if the version of the downloaded resource, as it is known on the server, differs from what the local version of the app expects, this type of log may be accompanied by a checksum validation error, ``File is corrupt or invalid``.

## What is the impact of this error on the mobile application?

The app is in an invalid state and may only recover with an app store update and not an OTA.

## How to overcome this issue?

* Try to reload the App.
* If the issue remains, reinstall the App from the app store.
