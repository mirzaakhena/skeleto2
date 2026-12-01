---
type: feature
priority: low
lane: standard
labels: []
blocked_by: [261201133005]
related: []
touches: []
created: 2026-12-01 20:41
---

## Background

Diusulkan sebagai tampilan tambahan untuk viewer baru (2026-12-01), dengan tujuan memperlihatkan kompleksitas backend dalam bentuk yang mudah dipahami, dibaca dari kode saja tanpa dokumen terpisah. Bentuk tampilan di prototipe `~/Workspace/skeleto-lab/viewer` (kabel `wires.mjs`, menu di bilah atas, satu item sekali tampil, geser dan zoom) menjadi acuannya. Pemilik belum memutuskan tiket ini dikerjakan atau dibatalkan; keputusannya belakangan. Struktur satu garis lurus (controller, use case, gateway, config) adalah inti tujuan Skeleto, tetapi belum ada gambarnya.

## Request

Diagram komponen: aktor, use case, gateway, dan sistem luar sebagai empat kolom, dengan kabel ketergantungan sebenarnya (dari tipe parameter) dan kabel dari gateway ke sistem luar (`@Gateway {"system"}`). Gateway yang dipakai banyak use case dan gateway yang tidak dipakai siapa pun terlihat jelas; sorotan saat kursor di atas simpul.

## Done when

- [ ] Setiap use case, gateway, dan sistem luar tampil dengan kabel ke yang bergantung padanya; satu gateway dengan banyak pemakai tampil dengan jumlahnya.
- [ ] Gateway yang tidak dipakai use case mana pun ditandai, dan ketergantungan yang melanggar aturan jenis (use case ke use case, gateway ke gateway) ditandai merah.
- [ ] Klik simpul membuka sequence atau halaman gateway yang bersangkutan.
- [ ] Dibaca dari kode saja, tanpa konfigurasi atau dokumen dari aplikasi, dan ditautkan dari bilah navigasi.
- [ ] Dites terhadap data yang dihasilkan pembaca pada contoh perpustakaan dan satu contoh kecil kedua.
- [ ] Mendukung terang dan gelap serta layar sempit.

## Out of scope

Config dan wrapper (bukan aktor, use case, atau gateway) kecuali bila mudah ditambahkan sebagai kolom.
