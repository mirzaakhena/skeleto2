---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261204091903, 261204104801]
related: [261204091906, 261204091903]
touches: [docs, skills/skeleto/SKILL.md, TEMUAN.md]
created: 2026-12-04 09:23
---

## Background

Split from 261204091906 (owner decision 2026-12-04). The agreed proposal: test skeletons for a use case's transitions are made from the `transitions` in its `@UseCase` marker before the use case code is written. Open: who writes them, an explorer command (a generator) or the agent guided by the skill. A code generator was cancelled before (261118104605) because skeletons are written by the LLM; this needs the owner's decision before the ticket can be planned.

## Request

Before a use case's code is written, a test skeleton exists for each transition in its marker, in the mirrored test folder (261204091903), written by whichever writer the owner chooses.

## Done when

- [ ] (owner) The owner decides who writes test skeletons from transitions (an explorer command or the agent), and the decision is written in TEMUAN.md.
- [ ] The rest of this list is written once that decision is known.

## Out of scope

Running only affected tests (261204091906).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] Who writes the test skeletons from a use case's transitions? Options: (a) an explorer command, e.g. 'skeleto-explorer test-skeleton <dir> <use case>', writing one assertTransition case per transition into the mirrored test file; deterministic, but it is a code generator, which ticket 261118104605 cancelled because skeletons are written by the LLM; (b) the agent, guided by the skeleto skill, writes them before the use case code, and check (or 261201204107) shows transitions without a test. Recommended: (b), consistent with the earlier cancellation and with the modeler writing all other skeletons; mechanical help stays on the checking side.
  → saya setuju (b) (agent menulis kerangka tes dari transitions sebelum kode use case, dipandu skill skeleto; mesin menjaga di sisi pemeriksaan lewat halaman rencana; tidak ada perintah pembangkit) (owner, 2026-12-04)
- Q2 [answered] What does a skeleton test look like before the code exists, so the run stays green? Recommended: one node:test 'test.todo' per transition, named '<from> -> <to>', with the assertTransition call written inside, so it reports as todo (not failed) until the agent fills observe and act. Alternative: a failing test, so the gap is loud.
  → setuju (satu test.todo per transisi, bernama '<UseCase>: <State> <from> -> <to>'; tidak dihitung gagal; kuning di viewer tes langsung; diganti tes assertTransition saat use case dibangun) (owner, 2026-12-04)

## Decisions
- Lane standard: provisional; its content waits for the owner's decision on who writes test skeletons
- Waits for 261204091903 (skeletons go in the mirrored test folder) and for the owner's decision on who writes them; stays in backlog until answered
