---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261201133001]
related: []
touches: []
created: 2026-12-01 13:30
---

## Background

Pemilik (2026-12-01) meninggalkan scenario-explorer: viewer baru dibangun dari awal, memakai prototipe sebagai dasar. Proyek lama tidak dipindahkan, tidak diubah, dan tidak dibaca. Semua yang dibutuhkan viewer dibaca dari kode lewat penanda JSDoc dan komentar, tanpa berkas dokumentasi atau konfigurasi dari aplikasi (TEMUAN.md bagian 21). Tiket pemindahan 261201103901 dibatalkan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Dengan asumsi yang perlu dikonfirmasi pemilik: paket baru ini hidup di folder `explorer/` di repo ini (satu repo, dua paket, inti tidak berubah).

## Request

Paket `explorer/` dengan pembaca kode dan perintah `check`. Pembaca (satu-satunya yang mengimpor ts-morph) mengubah kode aplikasi menjadi data biasa: use case, gateway, entity beserta field dan relasi, tipe keadaan, tipe nilai, fungsi domain, penanda komentar, dan alur di dalam use case. `check` memeriksa konvensinya dan melaporkan semua temuan sekaligus, sebelum tampilan apa pun dibuat.

## Done when

- [ ] `explorer/` punya `package.json` sendiri, dependensi sendiri, tes sendiri, dan skrip akar menjalankan tesnya; `npm pack` inti tidak memuat `explorer/`; inti tidak mendapat dependensi baru.
- [ ] Pembaca menghasilkan, tanpa konfigurasi dari aplikasi: use case (aktor, transisi, judul, alur), gateway (sistem luar), entity (field, tipe, relasi `@Ref`, aturan), tipe keadaan (anggota, fase, waktu, turunan), tipe nilai bernama, fungsi domain, dan penanda komentar (`TechDebt`, `Decision`, `Assumption`, `Recommendation`, `Step`).
- [ ] `check` melaporkan: kunci penanda yang tidak dikenal (termasuk sisa `readTypeArguments`), use case tanpa `actor` atau dengan `actor` berupa daftar, aktor yang hanya dipakai satu use case atau ditulis dengan beberapa ejaan.
- [ ] `check` melaporkan pada `@State`: entity yang tidak ada, fase tanpa judul atau dengan anggota yang tidak ada atau ganda, anggota yang belum masuk fase, `derivedFrom` yang pemetaannya tidak lengkap atau menunjuk anggota yang tidak ada, transisi yang menyebut keadaan yang tidak ada, keadaan yang tidak pernah dicapai, dan use case yang menulis transisi pada keadaan turunan.
- [ ] `check` melaporkan: judul (baris pertama JSDoc) yang hilang, berakhir titik, terlalu panjang, atau ganda untuk anggota keadaan, entity, use case, gateway, dan tipe nilai (field hanya peringatan); gabungan nilai literal yang ditulis langsung pada field; nama tipe nilai ganda.
- [ ] `check` melaporkan: id bukan 12 digit atau ganda, rujukan `(<id>)` yang tidak punya `Decision`, `TechDebt`, `Assumption`, atau `Recommendation`, penanda komentar yang bentuknya salah, dan komentar `// Step:` yang tidak melekat pada pernyataan.
- [ ] `check` menghitung asumsi, rekomendasi, dan celah yang masih terbuka (antrean menunggu pemilik) dan kerangka `Planned`.
- [ ] Setiap pemeriksaan di atas punya tes yang menyebut fungsi, entity, atau tipe yang bermasalah; hasil dijalankan pada contoh perpustakaan menyatakan nol kesalahan.
- [ ] Tidak ada kode atau berkas yang berasal dari scenario-explorer; pembaca tidak membaca `docs/scenarios` atau dokumen lain.

## Out of scope

Tampilan (tiket 261201133005); alat pembuat id (tiket 261201133006); mengubah aturan di inti (tiket 261201133001).
