---
type: task
priority: high
lane: standard
labels: []
blocked_by: [261206220805]
related: []
touches: []
created: 2026-12-07 04:57
---
## Background
Two sessions can both be right and still decide differently about the same thing. The rules say one area is worked by one session (DEV-13), but entities, fields, value types, business errors, gateway contracts, actor names and outside-system names are shared by many areas and live outside any area folder (for example `src/entity/`). Nothing says who may change such a shared thing. Two sessions in two areas can each add a field for the same purpose under different names (for example `dueAt` and `deadline`), or make two entities for the same role (for example `Member` and `Borrower`). The machine refuses only the same name written twice, not the same meaning under two names. The owner asked (2026-12-07) that things used together by many parts be handled by one session only.

## Request
Add one rule to the development process: a thing shared between areas has one owner at a time. A session that needs a new field or entity first looks in the code and in the glossary for one that already means the same, and uses it. Only one session changes a shared thing at a time; another session that needs a change writes a `// Recommendation <id>` at the place and waits instead of adding it itself. The rule gets a number, a place in the checklist saying who checks it (the reviewer), and a pointer from the skeleto skill.

## Done when
- [ ] The development process document has a rule, with its own number, that names which things count as shared and states what a second session does when it needs a change.
- [ ] The rule gives one example with two fields of the same meaning under two names, and says what should have happened.
- [ ] The review checklist lists the rule, with who checks it.
- [ ] The skeleto skill points to the rule by its number, in one line.
- [ ] The rule does not contradict DEV-13 as the owner decided it in ticket 261206220805 (one area, one session at a time).
- [ ] `npm test` passes, including the document tests.

## Out of scope
- An automatic check in the explorer (a separate ticket).
