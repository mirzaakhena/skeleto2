---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133001]
related: []
touches: [docs/proses/utang-teknis.md, REVIEW_CHECKLIST.md, docs/README.md, test/readme.test.ts]
created: 2026-12-01 13:30
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133002 (celah, keputusan, asumsi, id), 261201211206 (proses pengembangan, mockup, arsip draft), 261201211207 (penanda, konsep, judul). Keputusan pemilik 2026-12-01 (TEMUAN.md bagian 21): kode menjadi satu-satunya sumber kebenaran, dokumen yang mengulang isi kode dibuang, dan proses pengembangan berjalan lewat mockup. Dokumen praktik di `docs/` dan `REVIEW_CHECKLIST.md` masih memuat aturan lama.

## Request

Perbarui aturan utang dan id: celah terbuka `// TechDebt <id>` dan dijawab `// Decision <id>`, asumsi dan rekomendasi di kode, format id `YYMMDDHHMM` + dua digit urutan dari alat, dan DEV-10 yang tidak lagi mendefinisikan celah sebagai id di peta.

## Done when

- [ ] DEV-10, UTG-1, UTG-2, dan UTG-3 tidak lagi mendefinisikan celah sebagai id di peta skenario; peta JSON tidak lagi disebut sebagai sumber.
- [ ] Aturan `Assumption`, `Recommendation`, `Decision`, bentuk id 12 digit, dan rujukan `(<id>)` tertulis, dengan tingkat Mesin atau Reviewer yang benar di `REVIEW_CHECKLIST.md` dan menunjuk pemeriksaan di tiket `check` (261201211202) bila bisa dijaga mesin.
- [ ] Tidak ada aturan yang saling bertentangan; `docs/README.md` (peta aturan) dan penomoran diperbarui.

## Out of scope

Aturan proses pengembangan (261201211206) dan aturan penanda dan konsep (261201211207).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [blocking] Done-when line 1 says items 3 to 14 of TEMUAN 21, but the Request also lists items 15 to 20 (actor names, phases, value types, derivedFrom, Step). Which range? Options: 3-14 / 3-20. Recommended: 3-20, the Request already names them.
- Q2 [blocking] Every code block in docs/ must be an excerpt of README or src/type.ts, or a whole new file (test/readme.test.ts). Where do examples of @Entity, @State, @Ref, Step and the comment markers come from? Options: (a) whole new example files written inside docs; (b) excerpts of the library example once it lives in explorer/ (the test learns that source; the marker part of this ticket then waits for the reader ticket); (c) grow the README warehouse example. Recommended: (b), one example checked by 'check', no second copy that can drift.
- Q3 [blocking] Which file is the 'small living document' that receives what has no home in code before drafts are archived, and where is the archive? Options: docs/CORE.md plus docs/GLOSSARY.md and no third file, archive in docs/arsip/ / a new named file. Recommended: CORE.md and GLOSSARY.md (item 13 already gives them that content), archive in docs/arsip/.
- Q4 [blocking] UTG-2 makes a gap branch refuse with a tech_debt BusinessError carrying the gap id. Does it stay, with the new 12-digit id? Options: stays / dropped. Recommended: stays; only the id format changes.

## Decisions
- Lane standard: rewrites rules across every practice document and the checklist; proposed split into three (debt and ids, development process, markers and concepts)
