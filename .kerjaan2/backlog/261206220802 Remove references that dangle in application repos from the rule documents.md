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
The rule documents are shipped with the plugin and read by agents in application repositories. There, the board tickets, `TEMUAN.md` and the Skeleto `CLAUDE.md` do not exist, and `CLAUDE.md` belongs to the application. Yet the documents refer to them: "`CLAUDE.md` section 4" in the base-of-components document, "`CLAUDE.md` section 1.1" and a ticket number in the built-in kinds document, about 19 mentions of `TEMUAN.md` in six documents, and ticket numbers in several status tables. Several documents also keep notes that something is "not yet decided by the owner" or "to be researched" inside a rule document, so a reader cannot tell whether the rule binds.

## Request
Remove from `docs/` every reference to a ticket, to `TEMUAN.md` and to the Skeleto `CLAUDE.md`. Where the reference carried a fact a reader needs, say the fact in the document itself or point to `README.md`. Move the open-question notes out of the rule documents to `TEMUAN.md` or the backlog, so that what remains in `docs/` is binding.

## Done when
- [ ] A search of `docs/` finds no ticket number, no `TEMUAN` and no reference to the Skeleto `CLAUDE.md`.
- [ ] No rule document keeps a note saying a point is undecided or to be researched; each such note exists in `TEMUAN.md` or the backlog.
- [ ] Status tables that were stale (for example the claim in the debt document that a reviewer checks ids "until the explorer exists") are correct or removed.
- [ ] `npm test` passes, including the document tests.

## Out of scope
- Rule numbers, titles and meaning do not change.
