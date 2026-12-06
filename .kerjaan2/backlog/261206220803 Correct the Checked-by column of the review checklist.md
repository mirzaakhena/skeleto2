---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-06 22:08
---
## Background
The review checklist says, per rule, who checks it: the machine (Skeleto at startup, or the explorer `check`), the reviewer, or the process. Three rows are out of date against the code. ACT-4 says only the explorer checks it, but Skeleto's core also refuses it at startup. UTG-1 says "reviewer", but the explorer already refuses a marker of a wrong form. KOM-8 says "reviewer", but the explorer already refuses a test file left inside `src/` and a test with no source file at its mirrored path.

## Request
Make the "Checked by" column agree with what the code checks today, for these three rules and for any other row found out of date while checking, keeping a note of what is still left to the reviewer.

## Done when
- [ ] ACT-4, UTG-1 and KOM-8 say what the machine checks and what is left to the reviewer.
- [ ] Every row that says "machine" names something the code really checks, confirmed against the code.
- [ ] Every rule the explorer checks but the checklist lists as "reviewer" has been looked for, and the result is recorded in the ticket.
- [ ] `npm test` passes, including the checklist tests.
