---
type: feature
priority: low
lane: standard
labels: []
blocked_by: [261201211203]
related: []
touches: []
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
- [ ] Dibaca dari kode saja, tanpa konfigurasi atau dokumen dari aplikasi, dan ditautkan dari bilah navigasi.
- [ ] Dites terhadap data yang dihasilkan pembaca pada contoh perpustakaan dan satu contoh kecil kedua.
- [ ] Mendukung terang dan gelap serta layar sempit.

## Out of scope

Menggabungkan beberapa aktor sekaligus.
