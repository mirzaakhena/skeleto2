---
type: feature
priority: low
lane: standard
labels: []
blocked_by: [261204091907, 261204104801]
related: [261204091907, 261204091905, 261201204107]
touches: [packages/explorer/src/transition.ts, packages/explorer/src/result.ts, packages/explorer/src, packages/explorer/test]
created: 2026-12-04 09:23
---

## Background

Split from 261204091907 (owner decision 2026-12-04). 261204091907 delivers the node:test reporter and the live viewer (running, passed, failed, duration). This ticket adds business-meaning events from the Skeleto test helpers `assertTransition` and `assertCombination` (explorer/src/transition.ts), e.g. "Contract: Searching -> Accepted proven", without changing test code. The helpers already write `.skeleto/transitions/<useCase>.json` next to the application directory (explorer/src/result.ts); 261204091905 and 261201204107 read the same files.

## Request

While tests run, the live viewer shows each transition and combination the helpers prove or fail, in business words, as it happens.

## Done when

- [ ] Each passing `assertTransition` case appears in the live viewer as "<entity or state>: <from> -> <to> proven" (and a failing one as not proven, with its message) while the run is still going.
- [ ] Each `assertCombination` case appears the same way, with its outcome (allowed or refused).
- [ ] No test file of the example application changes to get these events.
- [ ] Tested on the example application.
- [ ] (owner) The owner runs the example tests and says the proven transitions read clearly live.

## Out of scope

Keeping a history of runs; the static viewer's coverage pages (261204091905, 261201204107).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] How do business events reach the live viewer, given node:test runs each test file in a child process while the reporter runs in the parent? Options: (a) the live server watches .skeleto/transitions/*.json, which assertTransition and assertCombination already write after every case, and turns each new or changed case into an event; no change to the helpers' API or to test code; (b) the helpers emit node:test diagnostics, which needs the test context passed in and so changes test code. Recommended: (a).
  → setuju (opsi a: viewer tes langsung membaca berkas hasil di .skeleto/transitions/ yang sudah ditulis assertTransition dan assertCombination, menampilkan kalimat bisnis seperti 'PayFine: FineStatus Unpaid -> Paid terbukti'; kode tes tidak berubah) (owner, 2026-12-04)

## Decisions
- Lane standard: live viewer reads helper results as they are written
- Waits for 261204091907: adds business events to the live viewer that ticket builds
- 2026-12-04 moved to todo: Owner answered all questions; wave 2 (2026-12-04)
