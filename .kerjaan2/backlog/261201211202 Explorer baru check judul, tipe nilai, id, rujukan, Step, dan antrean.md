---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133003]
related: []
touches: [explorer/]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133003 (paket dan pembaca), 261201211201 (check penanda, aktor, keadaan), 261201211202 (check judul, tipe nilai, id, rujukan, Step, antrean). Pertanyaan yang tercatat pada tiket ini berlaku untuk ketiganya. Pemilik (2026-12-01) meninggalkan scenario-explorer: viewer baru dibangun dari awal, memakai prototipe sebagai dasar. Proyek lama tidak dipindahkan, tidak diubah, dan tidak dibaca. Semua yang dibutuhkan viewer dibaca dari kode lewat penanda JSDoc dan komentar, tanpa berkas dokumentasi atau konfigurasi dari aplikasi (TEMUAN.md bagian 21). Tiket pemindahan 261201103901 dibatalkan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Dikonfirmasi pemilik (2026-12-01): paket baru ini hidup di folder `explorer/` di repo ini (satu repo, dua paket, inti tidak berubah).

## Request

Perintah `check` memeriksa judul, tipe nilai, id, rujukan, komentar `Step`, dan menghitung antrean menunggu pemilik, di berkasnya sendiri per kelompok pemeriksaan.

## Done when

- [ ] `check` melaporkan: judul (baris pertama JSDoc) yang hilang, berakhir titik, terlalu panjang, atau ganda untuk anggota keadaan, entity, use case, gateway, dan tipe nilai (field hanya peringatan); gabungan nilai literal yang ditulis langsung pada field; nama tipe nilai ganda.
- [ ] `check` melaporkan: id bukan 12 digit atau ganda, rujukan `(<id>)` yang tidak punya `Decision`, `TechDebt`, `Assumption`, atau `Recommendation`, penanda komentar yang bentuknya salah, dan komentar `// Step:` yang tidak melekat pada pernyataan.
- [ ] `check` menghitung asumsi, rekomendasi, dan celah yang masih terbuka (antrean menunggu pemilik) dan kerangka `Planned`.
- [ ] Setiap pemeriksaan di atas punya tes yang menyebut fungsi, entity, atau tipe yang bermasalah, dan hasil pada contoh perpustakaan adalah nol kesalahan.

## Out of scope

Pemeriksaan penanda, aktor, dan `@State` (tiket 261201211201).
