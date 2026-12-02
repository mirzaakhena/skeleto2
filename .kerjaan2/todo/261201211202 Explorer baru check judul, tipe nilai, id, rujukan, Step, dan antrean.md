---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133003, 261201133006]
related: [261201211201, 261201133006]
touches: [explorer/]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133003 (paket dan pembaca), 261201211201 (check penanda, aktor, keadaan), 261201211202 (check judul, tipe nilai, id, rujukan, Step, antrean). Pertanyaan yang tercatat pada tiket ini berlaku untuk ketiganya. Pemilik (2026-12-01) meninggalkan scenario-explorer: viewer baru dibangun dari awal, memakai prototipe sebagai dasar. Proyek lama tidak dipindahkan, tidak diubah, dan tidak dibaca. Semua yang dibutuhkan viewer dibaca dari kode lewat penanda JSDoc dan komentar, tanpa berkas dokumentasi atau konfigurasi dari aplikasi (TEMUAN.md bagian 21). Tiket pemindahan 261201103901 dibatalkan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Dikonfirmasi pemilik (2026-12-01): paket baru ini hidup di folder `explorer/` di repo ini (satu repo, dua paket, inti tidak berubah).

## Request

Perintah `check` memeriksa judul, tipe nilai, id, rujukan, komentar `Step`, dan menghitung antrean menunggu pemilik, di berkasnya sendiri per kelompok pemeriksaan.

## Done when

- [ ] `check` melaporkan sebagai kesalahan: judul (baris pertama JSDoc) yang hilang, kosong, berakhir titik, lebih dari satu baris, atau ganda dalam satu tipe keadaan, untuk anggota keadaan, entity, use case, dan gateway; gabungan nilai literal yang ditulis langsung pada field; nama tipe nilai ganda.
- [ ] `check` melaporkan sebagai peringatan (tiga dari enam yang ditetapkan pemilik 2026-12-02; tiga lainnya di 261201211201): field tanpa judul; tipe nilai atau nilai tanpa judul; judul lebih dari 40 karakter setelah di-trim (tepat 40 sah), untuk jenis apa pun.
- [ ] `check` melaporkan sebagai kesalahan: id yang bukan 6 karakter dari alfabet id atau ganda di kode, rujukan `(<id>)` yang tidak punya `Decision`, `TechDebt`, `Assumption`, atau `Recommendation`, penanda komentar yang bentuknya salah, dan komentar `// Step:` yang tidak melekat pada pernyataan (komentar lain seperti `Decision` boleh berada di antaranya, baris kosong tidak). Alfabet dan panjang id **tidak ditulis ulang di sini**: dipakai dari satu definisi di kode yang sama dengan pembuat id (tiket 261201133006).
- [ ] `check` menghitung asumsi, rekomendasi, dan celah yang masih terbuka (antrean menunggu pemilik) dan kerangka `Planned`.
- [ ] Setiap pemeriksaan di atas punya tes yang menyebut fungsi, entity, atau tipe yang bermasalah, dan hasil pada contoh perpustakaan adalah nol kesalahan.
- [ ] `check` keluar dengan status bukan nol bila ada kesalahan; peringatan tidak mengubah status keluar. Pemeriksaannya ada di berkas sendiri per kelompok, terpisah dari tiket 261201211201.

## Out of scope

Pemeriksaan penanda, aktor, dan `@State` (tiket 261201211201).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Waits for 133006: the id alphabet and length live in one definition in code, written by 133006, which this ticket's id-shape check imports; Done-when changed from 12 digits to 6 random characters (owner 2026-12-02)
