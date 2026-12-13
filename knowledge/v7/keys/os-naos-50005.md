---
type: Error Code
sources: [{resource: "https://success.outsystems.com/support/errors/mabs_errors/os_naos_50005/"}]
---

# OS-NAOS-50005

## Error Message

`An error occurred while fetching the extensibility configurations.`

## Cause

The system couldn't retrieve the configuration data required for extensibility features. This is often caused by one or more of the following issues:

1. **Malformed Extensibility Configuration JSON**: Missing or invalid properties, such as `key`, `name`, `type`, or `url`.

1. **Missing Extensibility Resources**: Resources specified in the JSON are not accessible or have invalid URLs.

## Impact

The build process depends on the extensibility configurations for key functionality and fails without valid configurations.

## Recommended action

Ensure that the necessary extensibility configurations are available and correctly set up.

If the problem persists, create a case with [OutSystems support](https://www.outsystems.com/support/portal/open-support-case?ErrorCode=OS-NAOS-50005).
