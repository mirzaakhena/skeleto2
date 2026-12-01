---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261201133003, 261201211202]
related: []
touches: [explorer/]
created: 2026-12-01 13:30
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133005 (kerangka, navigasi, indeks, antrean), 261201211203 (peta keadaan dan kabel bersama), 261201211204 (sequence), 261201211205 (diagram entity). Lanjutan tiket pembaca kode dan pemeriksaan (261201133003): tampilan viewer baru dibangun dari kode saja, tanpa peta JSON tulis tangan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Prototipe itu sudah memuat semua tampilan di bawah dan keputusan desainnya tercatat di TEMUAN.md bagian 21, butir 9 sampai 20.

## Request

Perintah `build` di `explorer/` yang menghasilkan halaman-halaman viewer: kerangka bersama (bilah navigasi, tema, bingkai geser dan zoom), indeks, dan antrean menunggu pemilik. Tampilan lain ditambahkan oleh tiket 261201211203, 261201211204, dan 261201211205.

## Done when

- [ ] Antrean menunggu pemilik: celah terbuka, asumsi, rekomendasi, kerangka `Planned`, jalan pintas, dan keputusan beserta tempat yang merujuknya, dengan umur dari id.
- [ ] Indeks: kartu setiap tampilan dan daftar use case per aktor.
- [ ] Navigasi: setiap halaman punya bilah tetap di atas yang menaut ke semua tampilan (indeks, antrean, entity, sequence, setiap peta keadaan) dan menandai halaman yang sedang dibuka, sehingga berpindah antartampilan tidak bergantung pada tombol Back peramban; tautan antartampilan (dari entity ke keadaannya, dari indeks ke use case) tetap ada.
- [ ] Seluruh tampilan berjalan pada contoh perpustakaan dan pada satu contoh kedua yang lebih kecil di dalam tes; hasilnya diperiksa dengan tes terhadap data yang dihasilkan, bukan tangkapan layar.
- [ ] Mendukung terang dan gelap serta layar sempit (bilah navigasi dan panel membungkus tanpa memotong), diperiksa pada kedua tema dan pada lebar telepon, dan tidak memuat sumber daya dari luar.
- [ ] Halaman Antrean memakai pola yang sama dengan halaman lain (bagian bertab atau menu), bukan satu halaman panjang berisi lima tabel.
- [ ] Tidak ada dukungan untuk peta skenario JSON atau format lama.

## Out of scope

Peta keadaan, sequence, dan diagram entity; alat untuk agent; penerapan pada nukitu.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [blocking] 'Checked in both themes and at phone width': by whom? A real check needs a browser. Options: (a) tests on the generated HTML (both colour schemes present, no external URL, no fixed widths) plus an (owner) line for looking at it; (b) a headless browser dependency in explorer. Recommended: (a).
- Q2 [blocking] Output shape of 'build': several pages in the out folder as in the prototype (index.html, queue.html, entities.html, sequence.html, one per state type), or one file? Recommended: several pages, as the prototype.

## Decisions
- Lane standard: ten Done-when lines, proposed split into shell+index+queue, state map, sequence, entity diagram
