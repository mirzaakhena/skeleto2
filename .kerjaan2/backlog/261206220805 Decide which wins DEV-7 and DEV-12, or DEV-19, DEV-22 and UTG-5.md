---
type: task
priority: high
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-06 22:08
---
## Background
Two parts of the process documents disagree. DEV-7 and DEV-12 say Supporting and Generic areas are not started before they are needed, and are built only as far as the recorded debt of Core needs. But UTG-5 (owner, 2026-12-01) allows a skeleton in any area, DEV-19 asks for skeletons of all candidate use cases, and DEV-22 schedules all six phases, down to Generic commands, without the condition "needed by Core". DEV-13 also makes one area one session, while DEV-22 orders queries across areas by area and name. An agent that follows all of them cannot tell which one wins.

## Request
The owner decides what the process is: are Supporting and Generic built only as far as Core needs (DEV-7, DEV-12), or all in the order of DEV-22? And is the unit of work one area per session (DEV-13) or one phase across areas (DEV-22)? Then the documents are changed to say that one thing, and the rule that lost is rewritten or retired (numbers are never reused).

## Done when
- [ ] The owner's answer is recorded in their own words in `docs/proses/pengembangan.md`.
- [ ] DEV-7, DEV-12, DEV-13, DEV-19 and DEV-22, the checklist and the skeleto skill no longer contradict each other.
- [ ] `npm test` passes.
