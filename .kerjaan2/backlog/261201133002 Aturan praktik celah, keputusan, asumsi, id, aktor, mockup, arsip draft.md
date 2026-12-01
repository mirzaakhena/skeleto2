---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133001]
related: []
touches: [docs/, REVIEW_CHECKLIST.md, test/readme.test.ts, TEMUAN.md]
created: 2026-12-01 13:30
---

## Background

Keputusan pemilik 2026-12-01 (TEMUAN.md bagian 21): kode menjadi satu-satunya sumber kebenaran, dokumen yang mengulang isi kode dibuang, dan proses pengembangan berjalan lewat mockup. Dokumen praktik di `docs/` dan `REVIEW_CHECKLIST.md` masih memuat aturan lama.

## Request

Dokumen praktik dan checklist diperbarui sesuai keputusan: celah terbuka `// TechDebt <id>` dan dijawab `// Decision <id>` di kode, asumsi dan rekomendasi `// Assumption <id>` dan `// Recommendation <id>`; id berformat `YYMMDDHHMM` + dua digit urutan yang dibuat alat (menggantikan `<proses>-<n>`); satu use case satu aktor (aktor `anyone` untuk yang tidak membedakan peran) dan penanda JSON di `@UseCase`/`@Gateway`; `@Entity`, `@State`, `@Ref` di tipe dan judul tampilan dari baris pertama JSDoc; repository dummy sama dengan satu use case dan contract type bersama lewat `import type`; urutan wawancara, klasifikasi, mockup bolak-balik, lalu kerangka kode, dan arsip dokumen draft setelah bagian yang tidak punya rumah di kode dipindahkan ke satu dokumen hidup kecil; DEV-6 dan DEV-9 hanya memuat yang tidak terbaca dari kode; `@Entity`, `@State` (fase, waktu, `derivedFrom`), `@Ref`, tipe nilai bernama, judul dari baris pertama JSDoc, aktor ditulis sebagai nama yang dibaca manusia, dan komentar `// Step:` di dalam use case (struktur dari kode, kata-kata dari komentar).

## Done when

- [ ] Setiap keputusan di butir 3 sampai 14 TEMUAN bagian 21 yang menyangkut aplikasi tercermin di aturan bernomor di `docs/`, dan baris yang bersangkutan di `REVIEW_CHECKLIST.md` ikut berubah, dengan tingkat dan pemeriksa (Mesin atau Reviewer) yang benar.
- [ ] DEV-6 dan DEV-9 tidak lagi mewajibkan daftar nama entity, use case, gateway, stub, atau anggapan; pemeriksaan "ada baris untuk setiap nama" dihapus dari checklist.
- [ ] DEV-10, UTG-1, UTG-2, dan UTG-3 tidak lagi mendefinisikan celah sebagai id di peta skenario; peta JSON tidak lagi disebut sebagai sumber.
- [ ] Aturan satu use case satu aktor dan aturan use case tidak memanggil use case (logika bersama lewat fungsi biasa atau gateway) tertulis jelas, termasuk aktor `anyone`.
- [ ] Alur pengembangan tertulis: wawancara dan klasifikasi, draft plaintext, mockup dengan repository dummy, titik jenuh, kerangka kode, arsip draft.
- [ ] Tidak ada aturan yang saling bertentangan; `docs/README.md` (peta aturan) dan penomoran diperbarui.
- [ ] Setiap aturan baru di atas yang bisa dijaga mesin menunjuk pemeriksaan di tiket explorer (261201133003) dan bukan hanya aturan reviewer; yang tidak bisa dijaga mesin ditulis sebagai aturan reviewer.
- [ ] Aturan baru memuat: gabungan nilai literal pada field harus diberi nama, `Step` harus tepat di atas pernyataannya, dan keadaan turunan tidak ditulis ulang oleh use case.

## Out of scope

Perubahan kode inti, explorer, dan sisi nukitu. Dokumen tentang scenario-explorer lama tidak diteruskan.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [blocking] Done-when line 1 says items 3 to 14 of TEMUAN 21, but the Request also lists items 15 to 20 (actor names, phases, value types, derivedFrom, Step). Which range? Options: 3-14 / 3-20. Recommended: 3-20, the Request already names them.
- Q2 [blocking] Every code block in docs/ must be an excerpt of README or src/type.ts, or a whole new file (test/readme.test.ts). Where do examples of @Entity, @State, @Ref, Step and the comment markers come from? Options: (a) whole new example files written inside docs; (b) excerpts of the library example once it lives in explorer/ (the test learns that source; the marker part of this ticket then waits for the reader ticket); (c) grow the README warehouse example. Recommended: (b), one example checked by 'check', no second copy that can drift.
- Q3 [blocking] Which file is the 'small living document' that receives what has no home in code before drafts are archived, and where is the archive? Options: docs/CORE.md plus docs/GLOSSARY.md and no third file, archive in docs/arsip/ / a new named file. Recommended: CORE.md and GLOSSARY.md (item 13 already gives them that content), archive in docs/arsip/.
- Q4 [blocking] UTG-2 makes a gap branch refuse with a tech_debt BusinessError carrying the gap id. Does it stay, with the new 12-digit id? Options: stays / dropped. Recommended: stays; only the id format changes.

## Decisions
- Lane standard: rewrites rules across every practice document and the checklist; proposed split into three (debt and ids, development process, markers and concepts)
