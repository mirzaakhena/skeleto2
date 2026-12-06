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
The Queue page of the explorer lists open gaps, assumptions, recommendations, planned skeletons, shortcuts, decisions and risky unproven use cases in tabs, each as a table. There is no way to search; finding one item means reading through the table.

## Request
The owner wants a search filter on the Queue page.

## Done when
- [ ] The Queue page has a search box; typing in it leaves only the rows whose text (such as id, question or decision, use case, file location) contains what was typed, ignoring upper and lower case.
- [ ] The search applies to every tab and stays in effect when switching tabs, and the reader can tell how many rows match in each tab.
- [ ] Clearing the box shows every row again.
- [ ] A tab with no matching row says so.
- [ ] A link that points to one item on the Queue page still opens that item.
- [ ] (owner) The search box looks right on the owner's application.
