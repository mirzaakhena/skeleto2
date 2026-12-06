---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-06 14:37
---

## Background
The Plan page of the explorer lists every use case in the order of work. After a summary and a table per phase, it shows one section for each phase one below the other: Core query, Core command, Supporting query, Supporting command, Generic query, Generic command and Unclassified. The page is long and the reader has to scroll to reach a later phase.

## Request
In the owner's words: make a tab for each of "Core query", "Core command" and the other phases on the Plan page.

## Done when
- [ ] Under the summary, every phase (Core query, Core command, Supporting query, Supporting command, Generic query, Generic command, Unclassified) is a tab that shows its number of use cases; choosing a tab shows only the table of that phase.
- [ ] The first phase that has use cases is chosen when the page opens.
- [ ] The summary and the table with the numbers per phase stay above the tabs, and each phase in that table still leads to its tab when chosen.
- [ ] A phase without use cases still says so when its tab is chosen.
- [ ] A link to one use case on the Plan page (such as plan.html#<use case>) opens the tab of its phase.
- [ ] (owner) The page reads well on the owner's application.
