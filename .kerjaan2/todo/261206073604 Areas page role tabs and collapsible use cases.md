---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-06 07:36
---

## Background
The Areas page of the explorer has tabs Core, Supporting and Generic. Under a tab, every area is shown in full one after another: description, decisions, then its use cases grouped by actor, each group under its own heading. The owner finds this hard to read and has to scroll far.

## Request
In the owner's words: "saya ingin untuk setiap rolenya bisa dibuat tab saja karena membacanya agaka sulit. Selain itu, untuk setiap Usecasesnya bisa dibuat collapse saja (seperti accordion) sehingga user bisa melihat semua judul usecase banyak sekaligus tanpa harus scroll ke bawah."

Asked what exactly collapses, the owner answered: "yang dicollapse itu adalah seperti (based on the owner's Areas page) - Pembatalan - Tambah Jam - Pemesanan - ..." — that is, each area is the collapsible item.

## Done when
- [ ] Under the Core, Supporting and Generic tabs, every area (for example Pembatalan, Tambah Jam, Pemesanan) is one collapsible row, closed when the page opens; a closed row shows the area's name, its class and how many use cases it has, so all areas of a tab can be seen at once.
- [ ] Opening a row shows that area's description, decisions and use cases; closing hides them again; several areas can be open at once.
- [ ] Inside an open area, the actors (such as Admin, Customer, Mitra, Penjadwal) are tabs, each with its number of use cases; only the chosen actor's use case titles show, and the first actor is chosen to begin with.
- [ ] Choosing an actor in one area changes nothing in another area or in the Core, Supporting and Generic tabs.
- [ ] A link that points to one area (as on the Sequence page) opens the right class tab with that area open.
- [ ] An area without use cases or without an area file still says so when opened.
- [ ] (owner) The page reads well on the owner's application.
