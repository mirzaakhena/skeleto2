---
type: task
priority: medium
lane: standard
labels: []
blocked_by: []
related: [261201211203]
touches: [explorer/]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133005 (kerangka, navigasi, indeks, antrean), 261201211203 (peta keadaan dan kabel bersama), 261201211204 (sequence), 261201211205 (diagram entity). Lanjutan tiket pembaca kode dan pemeriksaan (261201133003): tampilan viewer baru dibangun dari kode saja, tanpa peta JSON tulis tangan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Prototipe itu sudah memuat semua tampilan di bawah dan keputusan desainnya tercatat di TEMUAN.md bagian 21, butir 9 sampai 20.

## Request

Tampilan sequence per use case, dengan alur di dalam use case dan menu di bilah navigasi.

## Done when

- [ ] Sequence per use case: alur di dalam use case mengikuti `if`/`else`, `for`/`while`, `try`/`catch`, `switch`, `throw`, `continue`/`break`, panggilan gateway dan fungsi domain (dapat disembunyikan), dengan kata-kata dari komentar `// Step:`; use case kerangka (`UseCase.skeleton` atau `planned`) tampil dengan tanda belum dibangun, bukan sebagai alur kosong yang menyesatkan.
- [ ] Satu use case tampil sekali, dipilih dari menu Sequence di bilah navigasi yang dikelompokkan per aktor (juga lewat tombol sebelumnya dan berikutnya serta pemilih), sehingga tidak perlu menggulir panjang; geser dan zoom.
- [ ] Penyaring menurut aktor, entity, keadaan, sistem luar, status (termasuk belum dibangun), dan teks ada di panel lipat "Saring" yang menampilkan jumlah penyaring aktif dan menentukan yang bisa dipilih (label bahasa Inggris, mis. "Filter").
- [ ] Tampilan ini adalah satu `View` yang ditambahkan ke daftar `VIEWS` di `explorer/src/build.ts` (kerangka, bilah navigasi, dan indeks tidak diubah selain itu); semua label berbahasa Inggris; statis, dibaca dari kode, aplikasi tidak pernah dinyalakan; teks yang memuat `(:<id>)` ditautkan lewat `linkify` bukan ditulis ulang; tidak ada URL eksternal dan tidak ada lebar tetap baru.
- [ ] Tes pada HTML hasil `build` untuk contoh perpustakaan dan satu contoh kedua yang lebih kecil: halaman ada, kedua skema warna ada, isi pokok (lihat baris di atas) ada; tanpa peramban tanpa kepala dan tanpa dependensi baru.
- [ ] (owner) Pemilik melihat hasilnya di peramban pada tema terang dan gelap dan pada lebar telepon.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.
## Out of scope

Peta keadaan dan diagram entity.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Done-when updated (skeleton use cases marked, English labels, shared tail lines); independent of the wires; runs beside 211203
