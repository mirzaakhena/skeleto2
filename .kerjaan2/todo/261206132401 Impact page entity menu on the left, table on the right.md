---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-06 13:24
---

## Background
The Impact page of the explorer picks an entity to see which use cases touch it. The entities are buttons spread over the top of the page in rows, and each row starts with a label naming the state type of the entity (for example the label "Tahap permintaan pembatalan" next to the button "Permintaan pembatalan 36", or "Keadaan sertifikat" next to "Sertifikat 22"). The label and the button say nearly the same thing, so the information is shown twice. Below the buttons sits one table of the chosen entity with the columns "Use case" and "How it touches the entity".

## Request
Make two parts side by side, like a navigation menu: on the left the entity buttons, stacked vertically; on the right the table of the chosen entity. The repeated information between a group label and its button must go away.

## Done when
- [ ] The Impact page has two parts side by side: the entity buttons stacked vertically on the left, the table of the chosen entity on the right.
- [ ] Every entity is still reachable and still shows how many use cases touch it, and the group "No entity" still works.
- [ ] A state type that holds one entity is shown once, not as a label plus a button saying nearly the same; a state type that holds several entities still shows its name as a heading over them.
- [ ] Choosing an entity shows its table on the right without the left menu moving; a link to one entity (such as "card" on the Entity page or a link from elsewhere) still opens that entity.
- [ ] With 33 entities the left menu stays usable (it scrolls by itself if it is taller than the screen) and the table stays readable; on a narrow screen the two parts stack instead of squeezing.
- [ ] (owner) The page reads well on the owner's application.

## Out of scope
The explanatory text and legend above the buttons (they are handled by the ticket about the About button on every page).
