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
`docs/README.md` is the first rule document an agent reads when it applies the skeleto skill. About 85 lines are a useful map (purpose, scope, data principles, layers, how to review, document list, how to read a rule). The other 90 lines are a history of owner decisions and a table that maps old rule numbers (B, T, P) to new ones. That history already lives in git and in `TEMUAN.md`, some of it says it no longer applies, and the section "Lingkup" appears twice. Rule numbers are never reused, and a repository test checks the structure of these documents.

## Request
Make `docs/README.md` only a map: purpose, scope (once), data principles, the two layers, how to review, the document list and how to read a rule. Move the history of decisions and the old-number table out of it, to `TEMUAN.md`, without losing any decision.

## Done when
- [ ] `docs/README.md` is about 85 lines and has each section once.
- [ ] Every owner decision that was written in the removed history can still be found in `TEMUAN.md` or in the rule it concerns.
- [ ] No rule document points the reader to the old-number table in `docs/README.md`.
- [ ] `npm test` passes, including the document tests.
