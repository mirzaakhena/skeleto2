---
type: feature
priority: high
lane: standard
labels: []
blocked_by: [261204091902, 261204104801]
related: [261204091902, 261204091901]
touches: [agents/modeler.md, skills/discovery/SKILL.md, skills/skeleto/SKILL.md, docs/proses/tahap-depan.md, docs/proses/pengembangan.md, docs/README.md, packages/explorer/example, packages/explorer/test, test/agent-modeler.test.ts, test/skill-discovery.test.ts, TEMUAN.md]
created: 2026-12-04 09:23
---

## Background

Split from 261204091902 (owner decision 2026-12-04, via the session "Desain aplikasi flash sale"). 261204091902 delivers the Express controller package and one runnable skeleton controller; this ticket changes the front stage so the modeler agent writes controller skeletons instead of the API contract document (DEV-17, `docs/API.md`). Open questions now kept in the Nukitu API contract document (status codes and error shape, authentication and ownership, idempotency of money actions, file upload, paging, screen wording) become `TechDebt` or `Decision` notes in controller code so they reach the viewer Queue. The cancelled code generator (261118104605) is not revived: the modeler writes the skeletons.

## Request

The modeler agent and the front-stage skill write REST controller skeletons, one file per area holding a route for each of its use cases, on the Express package of 261204091902, instead of `docs/API.md`; open HTTP-boundary questions are written as TechDebt or Decision in the controller and counted in the viewer Queue.

## Done when

- [ ] (owner) The new wording of DEV-17 (controller skeletons replace the API contract document) and of the related lines in tahap-depan.md is approved by the owner.
- [ ] `agents/modeler.md` and `skills/discovery/SKILL.md` tell the agent to write controller skeletons that call their use case, and no longer write `docs/API.md`; every mention of `docs/API.md` in docs/, skills and agents is removed or aligned, and no rule, skill or agent text mentions an older `docs/API.md` or how to migrate an existing application (owner, Q2: application-specific adjustment is done in that application's repo, not here).
- [ ] The example the modeler copies from (`packages/explorer/example/`) holds at least one controller skeleton file per area (`src/controller/<area>.ts` form, one plain function holding all the area's routes, as decided on 261204091902 Q3) with an open HTTP question written as TechDebt, and `skeleto-explorer build` counts it in the Queue, with a test.
- [ ] `skills/skeleto/SKILL.md` names controller skeletons as part of the approved proposal.
- [ ] The decision is recorded in TEMUAN.md.
- [ ] Typecheck, tests, and build pass.

## Out of scope

The Express package itself (261204091902); OpenAPI; event-listener controllers.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] What is inside a controller skeleton before the use case is built? Recommended: it already does everything a finished controller does (takes the use case, maps body/params to the Request with a shape check, calls the use case); where the shape is not known yet it passes the body as is with '// TechDebt Planned Controller: request shape not checked yet', and since a Planned use case throws tech_debt the route answers 501 until it is built. Alternative: an empty route that answers 501 without calling the use case (contradicts 'already calls its use case').
  → Saya setuju saran kamu (kerangka controller sudah lengkap: ambil use case, susun Request, panggil use case; bentuk request yang belum pasti diteruskan apa adanya dengan // TechDebt Planned Controller; route menjawab 501 selama use case masih kerangka) (owner, 2026-12-04)
- Q2 [answered] What happens to an existing docs/API.md in an application (e.g. Nukitu's)? Options: (a) the modeler moves each open question from it into the matching controller as a TechDebt gap (with a new id) and the file is then archived with the draft (DEV-20, docs/arsip/); (b) it is left as is and only new apps stop producing it. Recommended: (a), so the open questions reach the Queue and no living document remains.
  → Aplikasi Nukitu saat ini adalah bentuk tidak ideal dari aturan baru Skeleto. Perubahan yang diterapkan KHUSUS pada kode Nukitu jangan sampai jadi aturan umum; Nukitu perlu adjustment khusus supaya sesuai aturan. TIDAK BOLEH ADA file docs/API.md: buat controllernya, hapus filenya. Begitu juga dengan hal lain. (Artinya: aturan, skill, dan modeler tidak menyebut docs/API.md lama atau cara migrasi aplikasi lama; penyesuaian Nukitu dikerjakan di repo Nukitu, bukan di sini.) (owner, 2026-12-04)

## Assumptions
- A1 [unseen] The decision goes in a new section appended at the end of TEMUAN.md, numbered with the next free number when the ticket merges (renumbered on rebase if a sibling landed first).
  Why: TEMUAN.md sections are numbered in order (last is 23) and several tickets of this batch append one; the merge queue settles order
  If wrong: Renumber the section
- A2 [unseen] The HTTP open questions the ticket lists (status codes and error shape, authentication and ownership, idempotency of money actions, file upload, paging, screen wording) are written as gaps '// TechDebt <id>: <question>' with ids from 'skeleto-explorer id' (UTG-1, UTG-8), and as '// Decision <id> (...)' once answered (UTG-6); the Queue already counts markers in every file under the scanned directory.
  Why: explorer/src/read.ts reads markers from every source file under the root
  If wrong: Change the marker form
- A3 [unseen] The controller skeleton in packages/explorer/example imports from 'skeleto-express' the way packages/express/example/src/controller/shelf.ts does; explorer reads the code and never runs it.
  Why: The landed express example sets the form
  If wrong: Change the import

## Decisions
- Lane standard: agent and skill text plus a controller skeleton in explorer/example counted by the Queue, with a test
- Waits for 261204091902: the skeletons the modeler writes stand on the Express package and the controller location rule that ticket settles
- All blockers done (261204091902, 261204104801); Q2 answer written into Done when: no mention of legacy docs/API.md or migration
- 2026-12-04 moved to todo: Owner asked to keep going (wave 2, 2026-12-04); all questions answered
