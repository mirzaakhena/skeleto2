---
type: feature
priority: low
lane: standard
labels: []
blocked_by: []
related: []
touches: [explorer/src/view]
created: 2026-12-01 20:41
---

## Background

Diusulkan sebagai tampilan tambahan untuk viewer baru (2026-12-01), dengan tujuan memperlihatkan kompleksitas backend dalam bentuk yang mudah dipahami, dibaca dari kode saja tanpa dokumen terpisah. Bentuk tampilan di prototipe `~/Workspace/skeleto-lab/viewer` (kabel `wires.mjs`, menu di bilah atas, satu item sekali tampil, geser dan zoom) menjadi acuannya. Pemilik belum memutuskan tiket ini dikerjakan atau dibatalkan; keputusannya belakangan. Struktur satu garis lurus (controller, use case, gateway, config) adalah inti tujuan Skeleto, tetapi belum ada gambarnya.

## Request

Diagram komponen: aktor, use case, gateway, dan sistem luar sebagai empat kolom, dengan kabel ketergantungan sebenarnya (dari tipe parameter) dan kabel dari gateway ke sistem luar (`@Gateway {"system"}`). Gateway yang dipakai banyak use case dan gateway yang tidak dipakai siapa pun terlihat jelas; sorotan saat kursor di atas simpul.

## Done when

- [ ] Setiap use case, gateway, dan sistem luar tampil dengan kabel ke yang bergantung padanya; satu gateway dengan banyak pemakai tampil dengan jumlahnya.
- [ ] Gateway yang tidak dipakai use case mana pun ditandai, dan ketergantungan yang melanggar aturan jenis (use case ke use case, gateway ke gateway) ditandai merah.
- [ ] Klik simpul use case membuka sequence-nya; klik gateway atau sistem luar menyorot semua yang bergantung padanya (tidak ada halaman gateway).
- [ ] Tampilan ini adalah satu `View` yang ditambahkan ke daftar `VIEWS` di `explorer/src/build.ts` dan ditautkan dari bilah navigasi; label berbahasa Inggris; dibaca dari kode saja, statis, aplikasi tidak pernah dinyalakan; teks yang memuat `(:<id>)` lewat `linkify`; tidak ada URL eksternal dan tidak ada lebar tetap baru.
- [ ] Tes pada HTML hasil `build` untuk contoh perpustakaan dan satu contoh kecil kedua, kedua skema warna ada; tanpa peramban tanpa kepala dan tanpa dependensi baru.
- [ ] (owner) Pemilik melihat hasilnya di peramban pada tema terang dan gelap dan pada lebar telepon; `npm run typecheck`, `npm test`, dan `npm run build` lulus.

## Out of scope

Config dan wrapper (bukan aktor, use case, atau gateway) kecuali bila mudah ditambahkan sebagai kolom.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Assumptions
- A1 [unseen] Clicking a gateway or external system highlights its dependents instead of opening a page
  Why: No gateway page exists in the viewer
  If wrong: Add a gateway page later

## Decisions
- Amended Done-when to the landed explorer (VIEWS list, English labels, linkify, owner look line); owner answers recorded
