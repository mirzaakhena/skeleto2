---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-06 14:43
---

## Background
The Entity page of the explorer shows the diagram of all entities and, below it, a card for each entity chosen with a combo box (a drop-down list) and previous and next arrows. The top bar has an "Entity" drop-down that lists the entities too. The owner wants the top bar items to be plain links, so the page itself must offer the list of entities.

## Request
Give the Entity page a vertical menu on the left that lists the entities, and the content on the right (the diagram and the card of the chosen entity), like the Impact and Sequence pages. The combo box goes away.

## Done when
- [ ] The Entity page has a vertical menu on the left listing every entity by its title, grouped as the top bar drop-down groups them today, and the diagram and the card of the chosen entity on the right; the combo box is gone.
- [ ] Choosing an entity in the menu shows its card and marks it in the diagram, as the combo box does today; clicking an entity in the diagram still chooses it, and the menu follows.
- [ ] A link to one entity (entity.html#<name>, from other pages) still opens that entity.
- [ ] The menu scrolls by itself when it is taller than the screen, and on a narrow screen the two parts stack, like the Impact page.
- [ ] (owner) The page reads well on the owner's application.

## Out of scope
The top bar (handled by the ticket about the plain links in the top bar).
