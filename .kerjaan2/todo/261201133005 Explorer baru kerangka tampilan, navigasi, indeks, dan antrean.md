---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: []
related: [261201133004]
touches: [explorer/]
created: 2026-12-01 13:30
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133005 (kerangka, navigasi, indeks, antrean), 261201211203 (peta keadaan dan kabel bersama), 261201211204 (sequence), 261201211205 (diagram entity). Lanjutan tiket pembaca kode dan pemeriksaan (261201133003): tampilan viewer baru dibangun dari kode saja, tanpa peta JSON tulis tangan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Prototipe itu sudah memuat semua tampilan di bawah dan keputusan desainnya tercatat di TEMUAN.md bagian 21, butir 9 sampai 20.

## Request

Perintah `build` di `explorer/` yang menghasilkan halaman-halaman viewer: kerangka bersama (bilah navigasi, tema, bingkai geser dan zoom), indeks, dan antrean menunggu pemilik. Tampilan lain ditambahkan oleh tiket 261201211203, 261201211204, dan 261201211205.

## Done when

- [ ] `build <dir> <out>` menulis halaman statis HTML dari kode ke folder keluaran (`index.html`, `queue.html`, dan halaman tampilan lain ditambahkan tiket turunan), tanpa pernah menyalakan aplikasi; label berbahasa Inggris; tidak ada dukungan untuk peta skenario JSON atau format lama.
- [ ] Antrean menunggu pemilik (halaman `queue.html`, memakai pola bagian bertab atau menu seperti halaman lain, bukan satu halaman panjang berisi banyak tabel): celah terbuka, asumsi, rekomendasi, kerangka `Planned`, jalan pintas, dan keputusan, dengan tempat yang merujuknya.
- [ ] `Decision` ditampilkan dengan pertanyaannya, asalnya (`<origin>`), dan keputusannya (bentuk `// Decision <id> (<origin>): <question> => <decision>`); rujukan `(:<id>)` di kode dan komentar dirender sebagai tautan ke penanda yang dituju (id tak dikenal tidak menjadi tautan).
- [ ] Indeks: kartu setiap tampilan dan daftar use case per aktor; navigasi: bilah tetap di atas yang menaut ke semua tampilan dan menandai halaman yang dibuka, tanpa bergantung pada tombol Back; tautan antartampilan (indeks ke use case, entity ke keadaannya) tetap ada.
- [ ] Hasil diperiksa dengan tes terhadap HTML yang dihasilkan, pada contoh perpustakaan dan satu contoh kedua yang lebih kecil: kedua skema warna (terang dan gelap) ada, tidak ada URL eksternal, tidak ada lebar tetap yang memotong layar sempit; tanpa peramban tanpa kepala dan tanpa dependensi baru.
- [ ] (owner) Pemilik melihat hasilnya di peramban pada tema terang dan gelap dan pada lebar telepon: bilah navigasi dan panel membungkus tanpa memotong.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.

## Out of scope

Peta keadaan, sequence, dan diagram entity; alat untuk agent; penerapan pada nukitu.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] 'Checked in both themes and at phone width': by whom? A real check needs a browser. Options: (a) tests on the generated HTML (both colour schemes present, no external URL, no fixed widths) plus an (owner) line for looking at it; (b) a headless browser dependency in explorer. Recommended: (a).
  → Option (a) (owner, 2026-12-02): tests on the generated HTML (both colour schemes present, no external URL, no fixed widths) plus an (owner) line for looking at it in a browser. No headless browser dependency in the explorer. (owner, 2026-12-02)
- Q2 [answered] Output shape of 'build': several pages in the out folder as in the prototype (index.html, queue.html, entities.html, sequence.html, one per state type), or one file? Recommended: several pages, as the prototype.
  → Option (a) (owner, 2026-12-02): several pages in the out folder as in the prototype (index.html, queue.html, entities.html, sequence.html, one per state type). The output is static HTML read from the code; the app is never started. (owner, 2026-12-02)

## Decisions
- Lane standard: ten Done-when lines, proposed split into shell+index+queue, state map, sequence, entity diagram
- Done-when reworked to match owner answers: static HTML, tests on HTML plus an (owner) look line, Decision shows question/origin/decision, (:id) rendered as links, English labels; 7 lines
- Runs beside 133004: 133005 adds build/HTML files in explorer/src, 133004 changes explorer/src/check, example and docs; overlap only in the example golden files, settled by the merge queue
