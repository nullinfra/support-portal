---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mobile_plugins_errors/os_plug_kstr_0006/"}]
---

# OS-PLUG-KSTR-0006

## Error message

The specified item already exists in the Keychain.

## Platform

iOS

## Cause

The iOS Keychain API returned an `errSecDuplicateItem` status when attempting to add a new item. The plugin tries to update existing items when a key already exists, but if the initial lookup and the subsequent write are interrupted (for example, due to a race condition), the Keychain may report a duplicate entry.

## Impact

The data was not saved to the Keychain.

## Recommended action

Remove the existing item using the `remove` operation and then save the data again using the `set` operation.

If the problem persists, open a support case with [OutSystems Support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-PLUG-KSTR-0006).
