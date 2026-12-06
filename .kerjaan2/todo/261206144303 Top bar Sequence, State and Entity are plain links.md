---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261206144301, 261206144302]
related: []
touches: []
created: 2026-12-06 14:43
---

## Background
The top bar of every explorer page has drop-downs for Sequence, State and Entity: clicking the label opens a list of pages or items. The Sequence page now has its own menu on the left, and the State and Entity pages are getting one too (two other tickets), so the drop-downs repeat what the pages offer.

## Request
In the owner's words: the top bar no longer needs these drop-downs; clicking "Sequence" goes straight to its page, which is simpler. The same holds for State and Entity: plain links, not drop-downs.

## Done when
- [ ] In the top bar, Sequence, State and Entity are plain links that go straight to their pages (sequence.html, states.html, entity.html); no item of the bar opens a drop-down any more.
- [ ] The link of the open page is still marked as open.
- [ ] Everything that was reachable through a drop-down is still reachable from the page itself (through its menu on the left).
- [ ] The code and styles of the drop-down menus are gone, not left unused.
- [ ] (owner) The bar looks right on the owner's application.
