---
type: Known Gap
title: A block event that does not reach the screen when the block is inside another block
sources:
- id: study
  resource: _shared/okf-study.md in the SupportPortalExperience workspace
- id: prompt
  resource: _shared/site-prompt-context.md in the SupportPortalExperience workspace
- id: block-events
  resource: /o11/screens-blocks-and-events/propagate-changes-from-a-reusable-screen-element.md
- id: pass-data
  resource: /o11/screens-blocks-and-events/block-communicate.md
---

# A block event that does not reach the screen when the block is inside another block

The documentation explains how a block's event is handled by its parent: [Use events to propagate changes from a block to the parent](../o11/screens-blocks-and-events/propagate-changes-from-a-reusable-screen-element.md).[^block-events] It also shows a child block's event handled by a parent block, to pass data between two blocks: [Pass Data Between Blocks](../o11/screens-blocks-and-events/block-communicate.md).[^pass-data] Neither says what happens when the event has to go on from that parent block to the screen, through both levels. The lifecycle-events page mentions nested blocks only for On Parameters Changed and On Destroy.[^study]

## What to do instead

Say that the documentation does not cover an event passing through nested blocks, and do not guess. Cite the two pages above as the nearest the docs come, and why they fall short: each covers one level. Then [send the draft](../index.md#send-the-draft).[^prompt]

[^block-events]: Use events to propagate changes from a block to the parent
[^pass-data]: Pass Data Between Blocks, docs-product-master `src/building-apps/ui/reuse/block-communicate.md`: a child block's event handled by a parent block
[^study]: OKF study, section 2, uc-02
[^prompt]: Site prompt context, uc-02: help falls short, and nothing is asked twice
