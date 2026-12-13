# BUG-002 • Empty case details during guidance

The first live Mentor turn had a guidance page and no saved case fields. The model could omit its draft, the backend copied only proposed fields, and the workspace counted four generic items. This made a correctly retrieved guide appear disconnected from the case.

## Changes

The backend keeps the initial customer report and exact OS error identifiers independently of model extraction. It records inferred request types, proposed changes and explicit selections separately. A selected infrastructure is never derived from documentation. For older unsubmitted drafts without a description or error code, the most recent customer message containing an OS error code supplies those details when loaded. This does not rewrite existing snapshots.

The summary shows the subject and investigation status. Review shows reported and inferred fields, relevant sources with platform scope, the agent explanation, the pending question and attempts. The resolution plan retains suggested steps. An outcome button records the reported outcome. A model-proposed prior attempt needs a verbatim excerpt from the current customer message. Free-form interpretation still depends on the model.

## Checks

The initial tests failed for both a guidance response with no draft and an earlier empty saved draft. The regression suite checks that the original report survives reload and infrastructure selection, that corrections and attempt quotes are handled, and that submitted records remain unchanged. The browser test uses an isolated PostgreSQL database and a simulated provider with the v7 bundle. No new paid calls were made.

[Desktop Review](case-desktop.png) · [Mobile Review](case-mobile.png) · [Workspace](case-workspace.png)
