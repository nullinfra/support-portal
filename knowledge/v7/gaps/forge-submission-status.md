---
type: Known Gap
title: How long a Forge submission's review takes, and where its status is shown
sources:
- id: owner
  resource: _shared/raw/2026-12-02-common-questions.md in the SupportPortalExperience workspace
- id: problem-space
  resource: _shared/problem-space.md in the SupportPortalExperience workspace
- id: share
  resource: /o11/forge/share-project.md
- id: submit
  resource: /odc/forge/submit.md
- id: decision
  resource: knowledge/okf-build/fix-prompt-2.md in the SupportPortalExperience workspace, decision D-3
---

# How long a Forge submission's review takes, and where its status is shown

People submit a component to the Forge, it stays pending approval, and they come to the portal to ask where it stands.[^owner]

What the docs say. In O11, an asset uploaded with the **Upload** option "is sent to the OutSystems Curation team for review", and the owner is "notified once the asset is approved and available in Forge" ([Sharing a project](../o11/forge/share-project.md)).[^share] In ODC, a new asset "gets reviewed by the OutSystems Forge team"; until it is approved it is visible only to the owner and their organization, and the owner can see it in Forge from the ODC Portal ([Submit assets to Forge](../odc/forge/submit.md)).[^submit]

What they do not say: how long a review usually takes, and where a submission's status can be seen while it is pending.[^problem-space]

## What to do instead

The platform is never asked here: Forge is an account question. Tell the person what the docs say above, for their platform if they named it, otherwise for both. Then [send the draft](../index.md#send-the-draft) as a short request **for the Forge team**, with what they said (the component, the platform, when it was submitted); ask for none of it. The docs name that team as the reviewer ("the OutSystems Forge team"; in O11, "the OutSystems Curation team"), so it is the team that can see the review queue and answer.[^submit] [^share] [^problem-space]

Do not give a review time, a forum tip or a place in Forge to look. The docs state none of them, and the product facts the agent gives must come from the documentation.[^decision]

[^owner]: The demo owner's account, 2026-12-02 (Portuguese, with a working translation)
[^share]: Sharing a project, docs-support-master `src/forge/forge-faqs/share-project.md`, the note after the upload confirmation
[^submit]: Submit assets to Forge, docs-odc-main `src/eap/building-apps/forge/submit.md`, the paragraph after the submission diagram
[^problem-space]: Problem space, P15 and S13; open question Q21
[^decision]: Decision D-3 of the second fix round (Q21), recommended on 2026-12-04; brief rule 4 (product facts come from public documentation). A recommendation awaiting its owner (the Forge team), not a confirmed policy
