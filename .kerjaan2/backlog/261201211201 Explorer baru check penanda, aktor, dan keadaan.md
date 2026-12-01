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

Perintah `check` memeriksa penanda JSON, aktor, dan `@State`, dengan satu berkas per kelompok pemeriksaan supaya tidak bertabrakan dengan tiket 261201211202, dan melaporkan semua temuan sekaligus.

## Done when

- [ ] `check` melaporkan: kunci penanda yang tidak dikenal (termasuk sisa `readTypeArguments`), use case tanpa `actor` atau dengan `actor` berupa daftar, aktor yang hanya dipakai satu use case atau ditulis dengan beberapa ejaan.
- [ ] `check` melaporkan pada `@State`: entity yang tidak ada, fase tanpa judul atau dengan anggota yang tidak ada atau ganda, anggota yang belum masuk fase, `derivedFrom` yang pemetaannya tidak lengkap atau menunjuk anggota yang tidak ada, transisi yang menyebut keadaan yang tidak ada, keadaan yang tidak pernah dicapai, dan use case yang menulis transisi pada keadaan turunan.
- [ ] Setiap pemeriksaan di atas punya tes yang menyebut fungsi, entity, atau tipe yang bermasalah, dan hasil pada contoh perpustakaan adalah nol kesalahan.
- [ ] `check` keluar dengan status bukan nol bila ada kesalahan, dan memisahkan kesalahan dari peringatan sesuai pertanyaan yang dijawab pemilik pada tiket 261201133003.

## Out of scope

Pemeriksaan judul, tipe nilai, id, rujukan, dan `Step` (tiket 261201211202).
