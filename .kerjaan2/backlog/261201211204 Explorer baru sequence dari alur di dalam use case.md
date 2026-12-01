---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201133005]
related: []
touches: [explorer/]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133005 (kerangka, navigasi, indeks, antrean), 261201211203 (peta keadaan dan kabel bersama), 261201211204 (sequence), 261201211205 (diagram entity). Lanjutan tiket pembaca kode dan pemeriksaan (261201133003): tampilan viewer baru dibangun dari kode saja, tanpa peta JSON tulis tangan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Prototipe itu sudah memuat semua tampilan di bawah dan keputusan desainnya tercatat di TEMUAN.md bagian 21, butir 9 sampai 20.

## Request

Tampilan sequence per use case, dengan alur di dalam use case dan menu di bilah navigasi.

## Done when

- [ ] Sequence: alur di dalam use case mengikuti `if`/`else`, `for`/`while`, `try`/`catch`, `switch`, `throw`, `continue`/`break`, panggilan gateway dan fungsi domain (dapat disembunyikan), dengan kata-kata dari komentar `// Step:`; satu use case tampil sekali, dipilih dari menu Sequence di bilah navigasi yang dikelompokkan per aktor (juga lewat tombol sebelumnya dan berikutnya serta pemilih), sehingga tidak perlu menggulir panjang; penyaring menurut aktor, entity, keadaan, sistem luar, status, dan teks ada di panel lipat "Saring" (menampilkan jumlah penyaring yang aktif) dan menentukan yang bisa dipilih; geser dan zoom.

## Out of scope

Peta keadaan dan diagram entity.
