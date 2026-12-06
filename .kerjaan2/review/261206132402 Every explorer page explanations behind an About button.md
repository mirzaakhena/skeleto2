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
The Sequence page of the explorer keeps its explanation of how to read it behind an "About" button, and the details of one use case behind a "Details" button, so the page itself shows only what the reader works with. Other pages show their explanations in the open: a paragraph under the title (for example how the complexity score is calculated on the Complexity page, how to read the Impact legend, what the Queue tabs mean).

## Request
In the owner's words: the information on how the score is calculated on the Complexity page should go into an information button like the "About" button on the Sequence page. "Sebenarnya semua bagian halaman harusnya diterapkan dengan cara serupa, tidak hanya halaman ini saja." So every page of the explorer should work this way.

## Done when
- [x] On the Complexity page, the explanation of how the score is calculated is behind an "About" button, closed when the page opens.
- [x] On every other page of the explorer, the paragraphs that only explain the page (the intro under the title, legends, how-to-read notes) are behind an "About" button that looks and behaves like the one on the Sequence page, closed when the page opens.
- [x] The title of each page, its tabs, filters, tables and diagrams stay in the open, and the facts that belong to the thing shown (for example the description of one entity or one state) stay in the open too.
- [x] No explanation is lost: every sentence that was on a page is still readable after pressing its About button.
- [ ] (owner) The pages read well on the owner's application.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Manual checks
- M1 [waiting] (item 5) 1. Build the viewer for your app.
  2. Open each page; only the title and an About button show above the content.
  3. Press About: the explanation appears; click elsewhere or press Esc to close it.

## Handoff
Added pageHead(title, innerHtml) in packages/explorer/src/view/page.ts: h1 plus a closed About details button, with shared css in baseCss and a click-outside close in menuScript (style.ts). Every page's intro, legends and how-to hints now go through it (Sequence keeps its own filterbox version). Facts about the shown thing (entity/state descriptions, warnings) stay open. Do not put a page's explanatory paragraphs back in the open; new pages should use pageHead.
