---
type: feature
priority: high
lane: standard
labels: []
blocked_by: [261204104801]
related: [261204091906]
touches: [docs/teknis/komponen.md, docs/konsep/use-case.md, docs/README.md, README.md, REVIEW_CHECKLIST.md, test/readme.test.ts, agents/modeler.md, skills/skeleto/SKILL.md, packages/explorer/src/check.ts, packages/explorer/src/check, packages/explorer/test, packages/explorer/README.md, TEMUAN.md]
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Aturan sekarang menaruh tes use case di sebelah berkasnya (`<use case snake>.test.ts`, KOM-8 di dokumen teknis komponen dan aturan berkas tes di konsep use case). Pemilik terganggu oleh "ledakan" jumlah berkas di folder sumber karena tes berdampingan dengan kode. Keputusan: tes dipisah dari kode utama. Usulan bentuk yang disepakati: folder tes yang mencerminkan folder sumber persis, misalnya `src/usecase/contract/contract_accept.ts` dan `test/usecase/contract/contract_accept.test.ts`, supaya hubungan kode dan tes tetap bisa ditebak mesin tanpa konfigurasi. `check` bisa menolak tes yatim (tes tanpa berkas sumber pasangannya).

## Request

Tes aplikasi berada di folder tes terpisah yang mencerminkan folder sumber, hubungan tes dan kodenya bisa ditebak tanpa konfigurasi, dan tes yang tidak punya pasangan ditolak pemeriksaan.

## Done when

- [ ] (owner) Kalimat aturan baru tentang letak tes disetujui pemilik, menggantikan aturan "di sebelahnya".
- [ ] Semua dokumen praktik, skill, dan agent yang menyebut letak tes diselaraskan, termasuk tabel letak berkas dan tabel nama use case.
- [ ] `check` explorer menolak tes yatim dan menyebut berkasnya, dengan tes.
- [ ] Fitur explorer yang memasangkan tes dengan use case (bila ada) membaca letak baru.
- [ ] Contoh aplikasi di repo mengikuti letak baru dan tetap lulus.
- [ ] Keputusan tercatat di TEMUAN.md; typecheck, tes, dan build lulus.

## Out of scope

Letak tes inti Skeleto sendiri (sudah di folder tes).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] Where is the test folder, and how does check find it? Recommended: 'test/' at the application root beside 'src/', mirroring the path below src/ (src/usecase/contract/contract_accept.ts <-> test/usecase/contract/contract_accept.test.ts); 'skeleto-explorer check <dir>' looks in <dir>/../test, the same way the transition results already live in <dir>/../.skeleto. No option or config.
  → setuju (test/ di akar aplikasi bersebelahan dengan src/, mencerminkan path di bawah src/; check mencari di <dir>/../test; tanpa opsi atau konfigurasi) (owner, 2026-12-04)
- Q2 [answered] Which tests does the rule cover? Recommended: every *.test.ts in test/ must mirror an existing source file under src/ (use case, entity, memory gateway alike); the one integration test main.test.ts stays at the project root as KOM-11 says and is exempt; non-test helper files in test/ (seeds, shared fixtures) are allowed anywhere and not checked. Alternative: move the integration test to test/main.test.ts.
  → setuju (setiap *.test.ts di test/ wajib punya pasangan di src/; main.test.ts tetap di akar proyek dan dikecualikan; berkas pembantu bukan tes bebas dan tidak diperiksa) (owner, 2026-12-04)
- Q3 [answered] What does check say about a *.test.ts still inside src/ (the old 'next to it' place)? Options: (a) error naming the file and its new place under test/; (b) warning; (c) nothing. Recommended: (a), the rule then has one form only, as the owner prefers for exports (CLAUDE.md 4.2).
  → setuju saranmu (opsi a: error yang menyebut berkas dan letak barunya di test/) (owner, 2026-12-04)

## Assumptions
- A1 [unseen] The decision goes in a new section appended at the end of TEMUAN.md, numbered with the next free number when the ticket merges (renumbered on rebase if a sibling landed first).
  Why: TEMUAN.md sections are numbered in order (last is 23) and several tickets of this batch append one; the merge queue settles order
  If wrong: Renumber the section
- A2 [unseen] A source file without a test is not reported; only orphan tests (no source file at the mirrored path) are errors, and an application without a test/ folder has nothing to check.
  Why: The ticket asks only to refuse orphans; coverage of transitions is 261201204107's
  If wrong: Add a warning for untested files in a follow-up
- A3 [unseen] The README example (docs/ tests such as src/usecase/stock/stock_transfer.test.ts and test/readme.test.ts, which runs *.test.ts files docs/ adds) moves to test/usecase/stock/stock_transfer.test.ts; REVIEW_CHECKLIST and every docs/ code block path are updated with it.
  Why: The ticket says the example application follows the new place; lessons say docs code blocks are excerpts or whole files at new paths
  If wrong: Move the file back
- A4 [unseen] Explorer pairs tests with use cases only through the result files keyed by use case name (.skeleto/transitions/<useCase>.json), not by test path, so that Done when line is met by checking and stating it, with no code change unless the worker finds a path-based pairing.
  Why: explorer/src/result.ts keys results by use case name
  If wrong: Change the pairing in a follow-up

## Decisions
- Lane standard: rule change plus a new check error in explorer and moved example tests; cheap to undo but not text only
- Not solo, no blocker: runs beside 261204091901; 261204091906 and 261204092303 wait for it because they read the test-to-source mapping it defines
- Explorer paths in this ticket's text (explorer/...) mean packages/explorer/... once 261204104801 has landed; this ticket waits for it
- 2026-12-04 moved to todo: Owner approved wave 1 (2026-12-04)
