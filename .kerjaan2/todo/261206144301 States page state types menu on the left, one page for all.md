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
The explorer has a page "All states" (states.html) that draws the diagrams of every state type one below the other with a filter by actor, and, separately, one page for each state type (state-<name>.html) with its own diagram, a numbered table of transitions and notes on its states. The pages for each state type are reached through a "State" drop-down in the top bar and from other pages (for example the Entity cards and the Actors page). The drop-down is redundant: the owner wants one page with a menu on the left instead.

## Request
In the owner's words: apply the same layout as the Impact and Sequence pages (a menu on the left, the content on the right, and a simpler header) to the page that shows the state diagrams. The left menu lists the state types by their titles, for example "Tahap permintaan pembatalan", "Keadaan sertifikat", "Tahap Kontrak", "Tahap permintaan tambah jam", one under the other, not as a drop-down.

## Done when
- [ ] states.html has a vertical menu on the left listing every state type by its title (no drop-down), and on the right the content of the chosen state type: its diagram, its numbered table of transitions and the notes on its states, as the page of that state type shows today.
- [ ] The filter by actor still works on the chosen state type.
- [ ] A link to one state type (from the Entity cards, the Actors page and elsewhere) opens states.html with that state type chosen; the separate pages state-<name>.html no longer exist and nothing links to them.
- [ ] The first state type is chosen when the page opens with no address to a state type; the menu scrolls by itself when it is taller than the screen, and on a narrow screen the two parts stack, like the Impact page.
- [ ] Nothing that the pages of the state types showed is lost except the repeated headers.
- [ ] (owner) The page reads well on the owner's application.

## Out of scope
The top bar (handled by the ticket about the plain links in the top bar).
