---
type: feature
priority: high
lane: standard
labels: [rule-change, request-from-nukitu]
blocked_by: []
related: []
touches: [docs/proses/pengembangan.md, docs/proses/utang-teknis.md, REVIEW_CHECKLIST.md]
created: 2026-11-25 15:54
---

## Background

Request from the nukitu application (its session "create-nukitu-mockup", 2026-11-25, with the nukitu owner's agreement recorded in its own docs). Its scenario map `docs/scenarios/contract.json` became too dense, and the owner decided to split it into several maps with no links between them, named with an order index so that they sort: `01-pesanan.json`, `02-pemesanan.json`, `03-terjadwal.json`, and so on. The old gaps `contract-1` to `contract-39` are referred to in many places (decision notes, the Core design, TechDebt markers in code, the gap test), so their ids must not change.

DEV-10 today says a map lives at `docs/scenarios/<process>.json`, `<process>` in snake_case, and a gap id is `<process>-<n>`, unique across all maps and never reused. Under that wording `03-terjadwal.json` would force `03-terjadwal-1` and forbid keeping `contract-11` there.

The Skeleto owner decided on 2026-11-25 to accept both parts of the request:
1. A map file name may start with an order index `NN-` that is not part of the process name: `03-terjadwal.json` is the process `terjadwal`. A file without an index stays valid.
2. A gap id is fixed for its whole life and unique across the application. A gap that moves to another map (because a map was split) keeps its old id; a new gap takes the process name of the map it is created in. Uniqueness across all maps is what a checker verifies.

The checker in Scenario Explorer is adapted by the session that owns it, outside this repository. The nukitu board keeps ticket 261125134703 waiting for this decision.

## Request

DEV-10, and every place in the rule set that repeats it, state the two decisions above: the optional `NN-` order index in a map's file name and how the process name is read from it, and a gap id that is fixed for life, unique across the application, kept when its gap moves to another map, and formed from the process name only when the gap is created.

## Done when

- [ ] DEV-10 says that a map file is `docs/scenarios/<process>.json` or `docs/scenarios/NN-<process>.json`, that `NN-` (two digits and a hyphen) only orders the maps and is not part of the process name, and gives an example of each.
- [ ] DEV-10 says that a gap id is `<process>-<n>` when the gap is created, never changes afterwards (also when the gap moves to another map), is unique across every map of the application, and is never reused; it gives the example of a gap that keeps its old id after a map is split, and its reason names the references (decisions, TechDebt markers, the gap test) that a changed id would break.
- [ ] The DEV-10 row of `REVIEW_CHECKLIST.md` keeps the rule's title word for word and its "checked by" text matches the new wording (unique across all maps, not necessarily named after its current file).
- [ ] `docs/proses/utang-teknis.md` and any other place that describes the gap id say the same as DEV-10.
- [ ] The gap test in `REVIEW_CHECKLIST.md` still reads every map under `docs/scenarios/`, indexed names included.
- [ ] `docs/README.md` records the change as the owner's decision of 2026-11-25, at the request of nukitu.
- [ ] `npm run typecheck`, `npm test` and `npm run build` pass.

## Out of scope

- The checker in Scenario Explorer (`lib/maps.js` in `~/Workspace/scenario-explorer`): changed by the session that owns it.
- Splitting nukitu's map: done in nukitu once this lands.
