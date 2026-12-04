---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261204091903, 261204104801]
related: [261204091906, 261204091903]
touches: [docs/konsep/use-case.md, docs/README.md, REVIEW_CHECKLIST.md, skills/skeleto/SKILL.md, test/readme.test.ts, TEMUAN.md]
created: 2026-12-04 09:23
---

## Background

Split from 261204091906 (owner decision 2026-12-04). The owner chose (Q1) that the agent, guided by the `skeleto` skill, writes test skeletons from a use case's `transitions` before writing its code; there is no generator command (a code generator was cancelled before, 261118104605). Machines guard the result on the checking side (the plan page, 261204091905, and the live test viewer, where a todo test is yellow). Shape (Q2): one node:test `test.todo` per transition, named `<UseCase>: <State> <from> -> <to>`, not counted as failed, replaced by a real `assertTransition` test when the use case is built. Tests live in the mirrored test folder (`test/usecase/<area>/<use case snake>.test.ts`, decided in 261204091903).

## Request

The rules and the `skeleto` skill tell the agent to write, before a use case's code, one `test.todo` per transition of its `@UseCase` marker in its mirrored test file, and to replace each with an `assertTransition` test when the use case is built.

## Done when

- [ ] (owner) The wording of the new rule (when the skeleton is written, its file, the one-todo-per-transition shape and name, and its replacement when the use case is built) is approved by the owner.
- [ ] The rule is written in docs/ next to the transition test rule of use cases, with an example that is an excerpt of a real file or a whole `*.test.ts` file at a new path (so it is type-checked and run by test/readme.test.ts), and docs/README.md and REVIEW_CHECKLIST.md list it.
- [ ] `skills/skeleto/SKILL.md` tells the agent to write the skeleton before the use case code, and states that there is no generator command.
- [ ] The decision is recorded in TEMUAN.md.
- [ ] Typecheck, tests, and build pass.

## Out of scope

A generator command; running only affected tests (261204091906); showing todo tests in the live viewer (261204091907).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] Who writes the test skeletons from a use case's transitions? Options: (a) an explorer command, e.g. 'skeleto-explorer test-skeleton <dir> <use case>', writing one assertTransition case per transition into the mirrored test file; deterministic, but it is a code generator, which ticket 261118104605 cancelled because skeletons are written by the LLM; (b) the agent, guided by the skeleto skill, writes them before the use case code, and check (or 261201204107) shows transitions without a test. Recommended: (b), consistent with the earlier cancellation and with the modeler writing all other skeletons; mechanical help stays on the checking side.
  → saya setuju (b) (agent menulis kerangka tes dari transitions sebelum kode use case, dipandu skill skeleto; mesin menjaga di sisi pemeriksaan lewat halaman rencana; tidak ada perintah pembangkit) (owner, 2026-12-04)
- Q2 [answered] What does a skeleton test look like before the code exists, so the run stays green? Recommended: one node:test 'test.todo' per transition, named '<from> -> <to>', with the assertTransition call written inside, so it reports as todo (not failed) until the agent fills observe and act. Alternative: a failing test, so the gap is loud.
  → setuju (satu test.todo per transisi, bernama '<UseCase>: <State> <from> -> <to>'; tidak dihitung gagal; kuning di viewer tes langsung; diganti tes assertTransition saat use case dibangun) (owner, 2026-12-04)

## Assumptions
- A1 [unseen] A birth (from null) is written '(none)' in the todo name, and a transition entry with several from values is one todo with the values joined by '|', as assertTransition already formats them in its messages (packages/explorer/src/transition.ts).
  Why: Keeps one spelling of transitions across helper, live viewer and skeleton
  If wrong: Rename the todos

## Decisions
- Lane standard: provisional; its content waits for the owner's decision on who writes test skeletons
- Waits for 261204091903 (skeletons go in the mirrored test folder) and for the owner's decision on who writes them; stays in backlog until answered
- Lane standard: rule text, skill and a docs example test file run by test/readme.test.ts; both blockers done, owner answered who writes
- 2026-12-04 moved to todo: Owner asked to keep going (wave 2, 2026-12-04); all questions answered
