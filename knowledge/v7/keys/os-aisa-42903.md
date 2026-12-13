---
type: Error Code
x-os-platform: [odc]
sources: [{resource: "https://success.outsystems.com/documentation/outsystems_developer_cloud/errors/mentor_studio_errors/os_aisa_42903/"}]
---

# OS-AISA-42903

## Error message

```
Mentor is currently unavailable due to reached usage limits. Limit resets in <reset_time>.
```

## Cause

Your organization has reached the daily usage limit for Mentor. The limit is a daily quota that applies to the whole organization.

## Impact

Mentor is unavailable for all users in the organization until the limit resets.

## Recommended action

Wait until the reset time shown in the error message, and then try again.

To understand how the limit works:

* The limit applies to the organization as a whole, not to individual users.
* The quota resets once a day. The error message shows the time remaining until the reset.
* The error message doesn't display the numeric limit.
* To confirm the limit that applies to your organization, check your organization's plan details or contact your OutSystems account team.

If you keep seeing this error after the reset time has passed, contact OutSystems Support.
