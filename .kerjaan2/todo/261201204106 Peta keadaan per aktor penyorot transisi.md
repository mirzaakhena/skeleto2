---
type: feature
priority: low
lane: standard
labels: []
blocked_by: []
related: []
touches: [explorer/src/view/state.ts]
created: 2026-12-01 20:41
---

## Background

Diusulkan sebagai tampilan tambahan untuk viewer baru (2026-12-01), dengan tujuan memperlihatkan kompleksitas backend dalam bentuk yang mudah dipahami, dibaca dari kode saja tanpa dokumen terpisah. Bentuk tampilan di prototipe `~/Workspace/skeleto-lab/viewer` (kabel `wires.mjs`, menu di bilah atas, satu item sekali tampil, geser dan zoom) menjadi acuannya. Pemilik belum memutuskan tiket ini dikerjakan atau dibatalkan; keputusannya belakangan. Peta keadaan sudah menyimpan aktor tiap transisi, tetapi pembaca yang bertanya "siapa bisa membatalkan dari keadaan mana" harus membaca tabel.

## Request

Pada peta keadaan, pilihan aktor (menu atau tombol) menyorot hanya transisi yang bisa dilakukan aktor itu dan memudarkan sisanya, termasuk keadaan yang tidak bisa dicapai atau ditinggalkan oleh aktor itu. Pilihan ikut ke alamat halaman.

## Done when

- [ ] Memilih aktor menyorot transisinya, dan keadaan yang tidak punya transisi untuk aktor itu memudar.
- [ ] "Siapa saja" dan Sistem diperlakukan sebagai aktor biasa dalam pilihan.
- [ ] Pilihan tetap setelah muat ulang (di alamat) dan dapat dikosongkan.
- [ ] Tampilan ini adalah satu `View` yang ditambahkan ke daftar `VIEWS` di `explorer/src/build.ts` dan ditautkan dari bilah navigasi; label berbahasa Inggris; dibaca dari kode saja, statis, aplikasi tidak pernah dinyalakan; teks yang memuat `(:<id>)` lewat `linkify`; tidak ada URL eksternal dan tidak ada lebar tetap baru.
- [ ] Tes pada HTML hasil `build` untuk contoh perpustakaan dan satu contoh kecil kedua, kedua skema warna ada; tanpa peramban tanpa kepala dan tanpa dependensi baru.
- [ ] (owner) Pemilik melihat hasilnya di peramban pada tema terang dan gelap dan pada lebar telepon; `npm run typecheck`, `npm test`, dan `npm run build` lulus.

## Out of scope

Menggabungkan beberapa aktor sekaligus.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Amended Done-when to the landed explorer (VIEWS list, English labels, linkify, owner look line); owner answers recorded
