---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261206132401]
related: []
touches: []
created: 2026-12-06 13:24
---

## Background
The Sequence page of the explorer picks a use case with a combo box (a drop-down list) and previous and next arrows, and draws the sequence of that one use case. The Impact page (see the ticket about its menu on the left) is being changed so the choices form a vertical menu on the left and the content sits on the right.

## Request
In the owner's words: instead of a combo box for choosing each use case, use the same layout as the Impact page: the use cases in a vertical menu on the left and the content on the right. "By default tampilkan semua hanya ada sequence nya saja. berikan checkbox filter untuk menampilkan semuanya."

Settled with the owner: by default the menu lists only the use cases that have a sequence to show, so the ones that are not built yet are left out. A checkbox switches to all use cases, the ones not built yet included.

## Done when
- [ ] The Sequence page has two parts side by side: the use cases as a vertical menu on the left, and the sequence of the chosen use case on the right; the combo box is gone. The previous and next arrows may stay if they still make sense.
- [ ] When the page opens, the menu lists only the use cases that are built, and a checkbox, not checked, offers to include the ones not built yet; checking it adds them to the menu, unchecking removes them again.
- [ ] A use case that is not built yet is marked as such in the menu and shows the same "not built yet" notice on the right as today.
- [ ] The search box and the filters by actor, entity, state, outside system and status keep working and narrow the menu; the count of listed use cases is still shown.
- [ ] A link to one use case (from the Actors, Areas, Impact and other pages) still opens that use case, also when it is not built yet (the checkbox is then switched on by itself so the use case is in the menu).
- [ ] The menu scrolls by itself when it is taller than the screen, and on a narrow screen the two parts stack, like the Impact page.
- [ ] (owner) The page reads well on the owner's application.

## Out of scope
The explanations and details behind the About and Details buttons (handled by the ticket about the About button on every page).
