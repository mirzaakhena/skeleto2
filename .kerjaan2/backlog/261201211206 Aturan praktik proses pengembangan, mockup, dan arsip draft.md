---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133001]
related: []
touches: [docs/proses/pengembangan.md, REVIEW_CHECKLIST.md, docs/README.md, docs/GLOSSARY.md, docs/CORE.md, test/readme.test.ts]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133002 (celah, keputusan, asumsi, id), 261201211206 (proses pengembangan, mockup, arsip draft), 261201211207 (penanda, konsep, judul). Keputusan pemilik 2026-12-01 (TEMUAN.md bagian 21): kode menjadi satu-satunya sumber kebenaran, dokumen yang mengulang isi kode dibuang, dan proses pengembangan berjalan lewat mockup. Dokumen praktik di `docs/` dan `REVIEW_CHECKLIST.md` masih memuat aturan lama.

## Request

Perbarui aturan proses pengembangan: wawancara dan klasifikasi, draft plaintext, mockup dengan repository dummy (satu metode satu use case, contract type bersama lewat `import type`), titik jenuh, kerangka kode, dan arsip draft; serta DEV-6, DEV-9, dan DEV-14 sesuai keputusan.

## Done when

- [ ] DEV-6 dan DEV-9 tidak lagi mewajibkan daftar nama entity, use case, gateway, stub, atau anggapan; pemeriksaan "ada baris untuk setiap nama" dihapus dari checklist.
- [ ] Alur pengembangan tertulis: wawancara dan klasifikasi, draft plaintext, mockup dengan repository dummy, titik jenuh, kerangka kode, arsip draft.
- [ ] Tidak ada aturan yang saling bertentangan; `docs/README.md` (peta aturan) dan penomoran diperbarui.

## Out of scope

Aturan utang dan id (261201133002) dan aturan penanda dan konsep (261201211207).
