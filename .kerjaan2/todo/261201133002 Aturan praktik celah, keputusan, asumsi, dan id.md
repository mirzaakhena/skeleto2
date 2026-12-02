---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133001]
related: [261201211206, 261201211207]
touches: [docs/proses/utang-teknis.md, docs/proses/pengembangan.md, docs/konsep, docs/teknis, REVIEW_CHECKLIST.md, docs/README.md, test/readme.test.ts]
created: 2026-12-01 13:30
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133002 (celah, keputusan, asumsi, id), 261201211206 (proses pengembangan, mockup, arsip draft), 261201211207 (penanda, konsep, judul). Keputusan pemilik 2026-12-01 (TEMUAN.md bagian 21): kode menjadi satu-satunya sumber kebenaran, dokumen yang mengulang isi kode dibuang, dan proses pengembangan berjalan lewat mockup. Dokumen praktik di `docs/` dan `REVIEW_CHECKLIST.md` masih memuat aturan lama.

## Request

Perbarui aturan praktik untuk butir 3 sampai 20 TEMUAN 21 (pemilik memilih rentang ini, 2026-12-01), kecuali yang dimiliki dua tiket saudara: proses pengembangan, mockup, DEV-6, DEV-9, DEV-14, dokumen hidup `docs/AREAS.md` dan `docs/GLOSSARY.md`, dan arsip draft (butir 2, 11, 13, 14) adalah milik 261201211206. Pembagian dengan 261201211207 supaya tidak ada aturan yang ditulis dua kali: tiket ini yang **menulis teks aturan** (butir 3, 4, 5, 6, 7, 9, 15 sampai 20) di dokumen praktik dan `REVIEW_CHECKLIST.md`, **tanpa blok kode baru** di `docs/` (rujuk contoh dengan kata-kata dan nama berkas); tiket 261201211207 hanya menambah contoh kutipan dari `explorer/example/` dan menaikkan baris yang bisa dijaga mesin dari Reviewer ke Mesin dengan menunjuk pemeriksaan `check`. Butir 8 (alat agent) dan butir 10 (peta kombinasi, tiket tes) tidak ditulis di sini.

Termasuk: DEV-10, UTG-1, UTG-2, dan UTG-3 tidak lagi mendefinisikan celah sebagai id di peta; celah terbuka `// TechDebt <id>` dan dijawab `// Decision <id>`; asumsi dan rekomendasi di kode; format id `YYMMDDHHMM` + dua digit urutan dari alat; UTG-2 tetap (cabang celah menolak dengan `tech_debt` yang membawa id baru); satu use case satu aktor (`anyone`), use case tidak memanggil use case, penanda JSON di `@UseCase` dan `@Gateway`, `@Entity`, `@State` (fase, waktu, `derivedFrom`), `@Ref`, judul dari baris pertama JSDoc, tipe nilai bernama, aktor sebagai nama yang dibaca manusia, dan `// Step:`.

## Done when

- [ ] DEV-10, UTG-1, UTG-2, dan UTG-3 tidak lagi mendefinisikan celah sebagai id di peta skenario; peta JSON tidak lagi disebut sebagai sumber; UTG-2 tetap dengan id 12 digit.
- [ ] Aturan `Assumption`, `Recommendation`, `Decision`, bentuk id 12 digit, dan rujukan `(<id>)` tertulis.
- [ ] Aturan butir 3, 9, dan 15 sampai 20 tertulis: satu use case satu aktor (termasuk `anyone`), use case tidak memanggil use case, penanda JSON, `@Entity`, `@State`, `@Ref`, judul, tipe nilai bernama, aktor, `derivedFrom`, dan `Step`.
- [ ] Setiap aturan baru ada di `REVIEW_CHECKLIST.md` dengan tingkat Mesin atau Reviewer yang benar; yang bisa dijaga mesin menunjuk pemeriksaan di tiket `check` (261201211201 untuk penanda, aktor, keadaan; 261201211202 untuk judul, tipe nilai, id, rujukan, Step).
- [ ] Tidak ada blok kode baru di `docs/`; tidak ada aturan yang saling bertentangan; `docs/README.md` (peta aturan) dan penomoran di `test/readme.test.ts` diperbarui.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.

## Out of scope

Aturan proses pengembangan, mockup, DEV-6, DEV-9, DEV-14, `docs/AREAS.md`, `docs/GLOSSARY.md`, dan arsip (261201211206); contoh kutipan dari `explorer/example/` dan penaikan ke tingkat Mesin (261201211207).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] Done-when line 1 says items 3 to 14 of TEMUAN 21, but the Request also lists items 15 to 20 (actor names, phases, value types, derivedFrom, Step). Which range? Options: 3-14 / 3-20. Recommended: 3-20, the Request already names them.
  → 3-20 (owner, 2026-12-01). Items 15-20 are in scope here too, even though ticket 261201211207 also lists markers and concepts; the planner should settle the overlap with 211207 and 211206 so two tickets do not write the same rule twice. (owner, 2026-12-01)
- Q2 [answered] Every code block in docs/ must be an excerpt of README or src/type.ts, or a whole new file (test/readme.test.ts). Where do examples of @Entity, @State, @Ref, Step and the comment markers come from? Options: (a) whole new example files written inside docs; (b) excerpts of the library example once it lives in explorer/ (the test learns that source; the marker part of this ticket then waits for the reader ticket); (c) grow the README warehouse example. Recommended: (b), one example checked by 'check', no second copy that can drift.
  → Owner (2026-12-02), in their words: code examples may be explained in the code itself, below or above the main code. Recorded as option (b): examples in docs are excerpts of the library example in explorer/example/, and the explanation lives in that example's own comments, placed above or below the code it explains; no second copy in docs. (Foreman's reading of the owner's answer; the owner can correct it.) (owner, 2026-12-02)
- Q3 [answered] Which file is the 'small living document' that receives what has no home in code before drafts are archived, and where is the archive? Options: docs/CORE.md plus docs/GLOSSARY.md and no third file, archive in docs/arsip/ / a new named file. Recommended: CORE.md and GLOSSARY.md (item 13 already gives them that content), archive in docs/arsip/.
  → Agreed (owner, 2026-12-01): docs/CORE.md plus docs/GLOSSARY.md and no third file; drafts are archived in docs/arsip/. (owner, 2026-12-01)
  → Option A (owner, 2026-12-01). CORRECTION of the earlier answer for Q3, which wrongly named docs/CORE.md: the living documents are docs/AREAS.md (the classification of ALL areas, Core, Supporting and Generic, as in DEV-5) and docs/GLOSSARY.md, and no third file. Drafts are archived in docs/arsip/. AREAS.md is not renamed to CORE.md. (owner, 2026-12-01)
- Q4 [answered] UTG-2 makes a gap branch refuse with a tech_debt BusinessError carrying the gap id. Does it stay, with the new 12-digit id? Options: stays / dropped. Recommended: stays; only the id format changes.
  → Stays (owner, 2026-12-01): UTG-2 remains; a gap branch refuses with a tech_debt BusinessError carrying the gap id, now in the new 12-digit format. Only the id format changes. (owner, 2026-12-01)

## Decisions
- Lane standard: rewrites rules across every practice document and the checklist; proposed split into three (debt and ids, development process, markers and concepts)
- Q2 (examples in docs) does not block this ticket as rewritten: no new code blocks in docs/; examples move to 211207
- Split with siblings: 133002 writes rule text for TEMUAN 21 items 3-7, 9, 15-20; 211206 owns 2, 11, 13, 14 (process, mockup, DEV-6/9/14, AREAS.md, GLOSSARY.md, arsip); 211207 only adds explorer/example excerpts and raises rules to Mesin
