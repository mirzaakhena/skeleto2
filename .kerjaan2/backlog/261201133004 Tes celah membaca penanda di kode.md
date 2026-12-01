---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133002, 261201211202]
related: []
touches: [REVIEW_CHECKLIST.md, docs/proses/utang-teknis.md, test/readme.test.ts]
created: 2026-12-01 13:30
---

## Background

Tes celah (UTG-3, di `REVIEW_CHECKLIST.md`, disalin ke akar aplikasi) sekarang mencocokkan peta skenario JSON dengan penanda di `src/`. Setelah peta dihapus, celah dan keputusannya hidup di kode (`TechDebt`, `Decision`), dan jumlah kerangka `Planned` perlu terhitung (UTG-5).

## Request

Tes celah membaca penanda `TechDebt <id>`, `Decision <id>`, `Assumption <id>`, dan `Recommendation <id>` langsung dari kode, tanpa peta JSON, dan melaporkan jumlah kerangka `Planned`.

## Done when

- [ ] Tes gagal bila satu id muncul di dua tempat, atau bila penanda `Decision` atau rujukan menunjuk id yang tidak pernah ada.
- [ ] Tes gagal bila penanda tidak berbentuk salah satu bentuk tetap UTG-1, atau menyebut tiket.
- [ ] Tes melaporkan jumlah kerangka use case bertanda `Planned`, dan gagal bila ada use case yang hanya melempar "not implemented" tanpa penanda itu.
- [ ] Tes membaca berkas saja, tidak menyalakan aplikasi, dan bisa disalin apa adanya ke akar aplikasi.
- [ ] Teks tes di `REVIEW_CHECKLIST.md` dan aturan UTG-3 sesuai; ada tes untuk setiap kegagalan di atas.

## Out of scope

Tes perpindahan keadaan dan tes uang.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [blocking] The gap test and 'check' (261201133003) would both enforce duplicate ids, dangling references, marker shape and the Planned count. One home or two? Options: (a) standalone copied test with no dependency, duplicating check's logic; (b) UTG-3 becomes 'Mesin: explorer check' and the copied test only runs check, so this ticket shrinks to that plus the 'not implemented without Planned' rule moving into check. Recommended: (b), one enforcement cannot disagree with itself.
- Q2 [blocking] Done-when line 1: a Decision replaces its TechDebt in place, so no file can show that its id 'never existed'. Recommended: only free-text references '(<id>)' must point to an existing marker; a Decision id is its own definition.
- Q3 [blocking] What exactly is 'only throws not implemented'? Recommended: a @UseCase whose returned function body is a single throw whose message contains 'not implemented', any letter case.

## Decisions
- Lane standard: waits for the debt rules of 261201133002; overlaps the id and marker checks of 261201133003, owner to choose one home
