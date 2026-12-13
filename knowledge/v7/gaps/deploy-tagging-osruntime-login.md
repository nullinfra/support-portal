---
type: Known Gap
title: A deploy that fails while tagging versions, with the OSRUNTIME login refused
sources:
- id: case
  resource: _shared/raw/2026-12-02-example-case.md in the SupportPortalExperience workspace
- id: study
  resource: _shared/okf-study.md in the SupportPortalExperience workspace
- id: im-2714
  resource: /o11/deployment-and-lifetime/im-2714.md
- id: d4
  resource: knowledge/inventory/decisions.yaml in the SupportPortalExperience workspace, decision D4-incident-models
---

# A deploy that fails while tagging versions, with the OSRUNTIME login refused

A deploy from Development to QA stops while "Tagging application versions in DEV". The log shows two failed lines:[^case]

- `Server was unable to process request. ---> Cannot open database "outsystems" requested by the login. The login failed. Login failed for user 'OSRUNTIME'.`
- `Deploy was aborted due to problems tagging applications.`

No page matches both lines. [Failed deployment or tagging](../o11/deployment-and-lifetime/im-2714.md) has the second line, but the cause it records is an environment in maintenance mode, not a refused database login, so it is only related: not a known case like this one.[^study] [^im-2714] [^d4]

## What to do instead

Do not claim a cause. Say that the docs have no page for this pair of errors, name the incident model above as related and why it does not fit, and open the case with both lines quoted exactly.[^study] Carry what the person already checked: in the case this gap comes from, the Configuration Tool's test connection for the runtime user succeeded on both environments, and the person could log in to SQL with that account.[^case] Ask which server and which database those checks were run against.[^study]

[^case]: The example case of 2025-03-19, its text and its attached deployment log, transcribed with redactions
[^study]: OKF study, section 2 (S12), finding 3 (a partial match is related, not the cause) and section 7 (S12)
[^im-2714]: The incident model's own symptoms and cause
[^d4]: Publication decision D4, answered 2026-12-04: the agent presents an incident model "as a known case that resembles the customer's, never as a diagnosis"
