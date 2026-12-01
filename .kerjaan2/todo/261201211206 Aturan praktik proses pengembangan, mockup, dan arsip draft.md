---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133001]
related: [261201133002, 261201211207]
touches: [docs/proses/pengembangan.md, REVIEW_CHECKLIST.md, docs/README.md, docs/GLOSSARY.md, docs/AREAS.md, docs/arsip, test/readme.test.ts]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133002 (celah, keputusan, asumsi, id), 261201211206 (proses pengembangan, mockup, arsip draft), 261201211207 (penanda, konsep, judul). Keputusan pemilik 2026-12-01 (TEMUAN.md bagian 21): kode menjadi satu-satunya sumber kebenaran, dokumen yang mengulang isi kode dibuang, dan proses pengembangan berjalan lewat mockup. Dokumen praktik di `docs/` dan `REVIEW_CHECKLIST.md` masih memuat aturan lama.

## Request

Perbarui aturan proses pengembangan: wawancara dan klasifikasi, draft plaintext, mockup dengan repository dummy (satu metode satu use case, contract type bersama lewat `import type`), titik jenuh, kerangka kode, dan arsip draft; serta DEV-6, DEV-9, dan DEV-14 sesuai keputusan (butir 2, 11, 13, 14 TEMUAN 21). Dokumen hidup adalah `docs/AREAS.md` (klasifikasi semua area, Core, Supporting, dan Generic, seperti DEV-5; bukan `CORE.md`, jawaban pemilik 2026-12-01 mengalahkan butir 13) dan `docs/GLOSSARY.md`, tanpa berkas ketiga; draft diarsipkan di `docs/arsip/`. Tiket ini tidak menulis aturan celah, id, penanda, atau konsep (milik 261201133002); jangan menulis ulang aturan yang sama, cukup rujuk nomornya.

## Done when

- [ ] DEV-6 dan DEV-9 tidak lagi mewajibkan daftar nama entity, use case, gateway, stub, atau anggapan; pemeriksaan "ada baris untuk setiap nama" dihapus dari checklist.
- [ ] `docs/GLOSSARY.md` didefinisikan hanya memuat arti bisnis istilah yang tidak jelas dari kode; `docs/AREAS.md` memuat klasifikasi semua area beserta alasannya dan keputusan lintas berkas.
- [ ] Alur pengembangan tertulis: wawancara dan klasifikasi, draft plaintext, mockup dengan repository dummy, titik jenuh, kerangka kode, arsip draft di `docs/arsip/`.
- [ ] Aturan mockup tertulis: repository dummy dan repository API sebagai dua implementasi satu antarmuka, satu metode satu use case, contract type lewat `import type`, mockup tidak diarsipkan.
- [ ] Tidak ada aturan yang saling bertentangan; `docs/README.md` (peta aturan), `REVIEW_CHECKLIST.md`, dan penomoran di `test/readme.test.ts` diperbarui; tidak ada blok kode baru di `docs/`.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.

## Out of scope

Aturan utang, id, penanda, dan konsep (261201133002, dan contoh serta penaikan ke Mesin di 261201211207).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Living docs are docs/AREAS.md and docs/GLOSSARY.md (owner answer overrides TEMUAN item 13 saying CORE.md)
