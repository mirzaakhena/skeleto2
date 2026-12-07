---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-07 19:07
---

## Background
DEV-29 writes each rule that the dummy runs as a Recommendation, and asks for a backend test only once the owner confirmed it as a Decision. DEV-31 lets integration close, and the dummy be deleted, whatever Recommendations are still open. A rule the owner has not confirmed then has no test, and its evidence in the dummy's code (file and line) is gone: a business rule can be lost with no test turning red. The reviewer of the earlier ticket found this.

## Request
Decided by the owner (2026-12-07, agreeing with the foreman's recommendation): the dummy may NOT be deleted before every Recommendation taken from it has been answered by the owner, and each confirmed one has a backend test. An answer "no, that rule is not used" is valid and is recorded too. Also make the summary of DEV-29 among the things a reviewer can check mention the test and the Recommendation state, as the checklist row does.

## Done when
- [ ] DEV-31 and its checklist row say the dummy is not deleted while any Recommendation taken from it is unanswered or any confirmed one lacks a backend test; an answer that the rule is not used is valid and stays written.
- [ ] The summary of what a reviewer can check for DEV-29 agrees with the checklist row.
- [ ] The discovery skill and the modeler agent agree where they speak of deleting the dummy; no other rule contradicts this.
- [ ] The repository's tests, typecheck and build pass.
