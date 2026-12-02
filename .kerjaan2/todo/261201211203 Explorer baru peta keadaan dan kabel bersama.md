---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: [261201211204, 261202101001]
touches: [explorer/]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133005 (kerangka, navigasi, indeks, antrean), 261201211203 (peta keadaan dan kabel bersama), 261201211204 (sequence), 261201211205 (diagram entity). Lanjutan tiket pembaca kode dan pemeriksaan (261201133003): tampilan viewer baru dibangun dari kode saja, tanpa peta JSON tulis tangan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Prototipe itu sudah memuat semua tampilan di bawah dan keputusan desainnya tercatat di TEMUAN.md bagian 21, butir 9 sampai 20.

## Request

Tampilan peta keadaan per tipe keadaan beserta modul kabel bersama (`wires`) yang juga dipakai diagram entity.

## Done when

- [ ] Peta keadaan satu halaman per tipe keadaan: kolom dari `phases` (atau dari jarak keadaan awal), kabel tegak lurus bersudut membulat dengan jembatan di persilangan, nomor pada garis dengan tabel di bawahnya (kelahiran bernomor 0 dan di urutan pertama), jalur utama (`main`), transisi waktu (`timed`) dibedakan dari transisi use case, transisi dari use case yang masih kerangka (`UseCase.planned` atau `skeleton`) dibedakan sebagai belum dibangun, transisi turunan dihitung dari `derivedFrom` dan ditandai, sorotan jalur saat kursor di atas keadaan, geser dan zoom dengan ukuran pas saat dibuka; judul keadaan dari baris pertama JSDoc ditampilkan apa adanya (judul lebih dari 40 karakter hanya peringatan `check`, tidak dipotong).
- [ ] Modul kabel (`wires`) dapat dipakai tampilan lain tanpa menyalin kode (diagram entity memakainya), dan dites langsung: tidak ada persilangan tanpa jembatan, kabel tidak menembus kotak pada contoh yang diuji.
- [ ] Tampilan ini adalah satu `View` yang ditambahkan ke daftar `VIEWS` di `explorer/src/build.ts` (kerangka, bilah navigasi, dan indeks tidak diubah selain itu); semua label berbahasa Inggris; statis, dibaca dari kode, aplikasi tidak pernah dinyalakan; teks yang memuat `(:<id>)` ditautkan lewat `linkify` bukan ditulis ulang; tidak ada URL eksternal dan tidak ada lebar tetap baru.
- [ ] Tes pada HTML hasil `build` untuk contoh perpustakaan dan satu contoh kedua yang lebih kecil: halaman ada, kedua skema warna ada, isi pokok (lihat baris di atas) ada; tanpa peramban tanpa kepala dan tanpa dependensi baru.
- [ ] (owner) Pemilik melihat hasilnya di peramban pada tema terang dan gelap dan pada lebar telepon.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.
## Out of scope

Sequence dan diagram entity.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Done-when updated to the landed shell (VIEWS list, skeleton/planned, linkify, English labels, tests on HTML plus an (owner) look); runs beside 211204; both append to VIEWS in build.ts (one-line conflict, merge queue)
- Overlap with bug 261202101001 (id cell css in view/style.ts): no dependency, both add css, merge queue settles it
