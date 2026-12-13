---
type: Known Gap
title: ODC timeouts the customer lacks the access to diagnose
sources:
- id: told
  resource: _shared/raw/2026-11-29-intake-brief.md in the SupportPortalExperience workspace
- id: problem-space
  resource: _shared/problem-space.md in the SupportPortalExperience workspace
- id: study
  resource: _shared/okf-study.md in the SupportPortalExperience workspace
- id: timeout-page
  resource: /odc/runtime-and-performance/long-server-requests-timeout.md
- id: im-3231
  resource: /odc/runtime-and-performance/im-3231.md
---

# ODC timeouts the customer lacks the access to diagnose

An ODC app keeps timing out and the customer cannot see the cause, because what would show it is not open to them.[^told] [^problem-space]

Some pages are candidates, and none is certain:[^study]

- [Long server requests timeout](../odc/runtime-and-performance/long-server-requests-timeout.md), a code finding for server action requests whose timeout is set above 10 seconds.[^timeout-page]
- [Error - Exception while reading from stream](../odc/runtime-and-performance/im-3231.md), for timers, SQL and aggregates that fail at a consistent mark, such as 30 seconds.[^im-3231]

## What to do instead

Offer the pages above as things to check, and say plainly that the documentation cannot tell which applies without information the customer does not have. Do not present either as the answer. Open the case with the app, the stage, when the timeouts happen and what the person can see, so the engineer starts from there.[^problem-space]

[^told]: The intake brief: "ODC timeouts the user cannot fix because they lack access"
[^problem-space]: Problem space, seed S5: "ODC timeouts, the customer cannot see the cause"; open questions Q2 and Q10
[^study]: OKF study, section 2, S5: several candidates, none certain
[^timeout-page]: Long server requests timeout (ODC docs)
[^im-3231]: Error - Exception while reading from stream (incident model, ODC)
