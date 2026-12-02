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

Diusulkan sebagai tampilan tambahan untuk viewer baru (2026-12-01), dengan tujuan memperlihatkan kompleksitas backend dalam bentuk yang mudah dipahami, dibaca dari kode saja tanpa dokumen terpisah. Bentuk tampilan di prototipe `~/Workspace/skeleto-lab/viewer` (kabel `wires.mjs`, menu di bilah atas, satu item sekali tampil, geser dan zoom) menjadi acuannya. Pemilik belum memutuskan tiket ini dikerjakan atau dibatalkan; keputusannya belakangan. Saat peta skenario JSON dibuang, label penolakan bersyarat (di nukitu 116 buah) kehilangan rumahnya; sekarang penolakan ada di kode sebagai `throw`, dengan kata-kata dari `// Step:`.

## Request

Halaman daftar semua aturan yang menolak: tiap `throw` dengan kondisinya (judul dari `Step`, atau teks kodenya), use case dan entity yang bersangkutan, dan jenis galatnya bila ada. Dapat disaring menurut entity, aktor, dan teks, dan dapat dikelompokkan per entity atau per use case.

## Done when

- [ ] Setiap `throw` yang dapat dijangkau dari sebuah use case tampil sekali dengan kondisinya, tempatnya (`berkas:baris`), dan use case-nya.
- [ ] Kondisi tanpa `Step` ditandai sebagai peringatan "belum ada kata-kata bisnis" dengan jumlahnya.
- [ ] Klik sebuah aturan membuka sequence use case-nya pada cabang itu.
- [ ] Tampilan ini adalah satu `View` yang ditambahkan ke daftar `VIEWS` di `explorer/src/build.ts` dan ditautkan dari bilah navigasi; label berbahasa Inggris; dibaca dari kode saja, statis, aplikasi tidak pernah dinyalakan; teks yang memuat `(:<id>)` lewat `linkify`; tidak ada URL eksternal dan tidak ada lebar tetap baru.
- [ ] Tes pada HTML hasil `build` untuk contoh perpustakaan dan satu contoh kecil kedua, kedua skema warna ada; tanpa peramban tanpa kepala dan tanpa dependensi baru.
- [ ] (owner) Pemilik melihat hasilnya di peramban pada tema terang dan gelap dan pada lebar telepon; `npm run typecheck`, `npm test`, dan `npm run build` lulus.

## Out of scope

Menelusuri `throw` di dalam fungsi domain (entity) yang dipanggil use case; boleh menjadi lanjutan.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Amended Done-when to the landed explorer (VIEWS list, English labels, linkify, owner look line); owner answers recorded
- 2026-12-02 moved to backlog: Not chosen by the owner yet; the owner decides which extra diagrams are built (asked next).
- Not blocked by 155702: it reads throws in use case flows only, which 155701 already shaped; runs beside 155703 (explorer/src/check, docs) since this touches explorer/src/view and build.ts only
