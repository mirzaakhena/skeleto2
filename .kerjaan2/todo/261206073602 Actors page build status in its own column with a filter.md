---
type: task
priority: medium
lane: light
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-06 07:36
---

## Background
The Actors page (the first page of the explorer) shows one tab per actor, each with a table of that actor's use cases (columns "Use case" and "Name"). A use case that is not built yet carries the text "(not built yet)" right after its title.

## Request
The owner wants the build status in a column of its own, and a filter to show only the use cases that are not built yet, only the built ones, or all of them. All is the default.

## Done when
- [ ] The table has a separate status column that says whether each use case is built or not built yet; the "(not built yet)" text no longer follows the title.
- [ ] A filter offers All, Built and Not built yet; All is selected when the page opens.
- [ ] Choosing Built or Not built yet shows only those rows, on every actor tab, also after switching tabs; choosing All shows every row again.
- [ ] When a tab has no use case matching the filter, the page says so instead of showing a bare empty table.
- [ ] (owner) The column and the filter look right on the owner's application.
