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

Tampilan peta keadaan per tipe keadaan beserta modul kabel bersama (`wires`) yang juga dipakai diagram entity.

## Done when

- [ ] Peta keadaan: kolom dari `phases` (atau dari jarak keadaan awal), kabel tegak lurus bersudut membulat dengan jembatan di persilangan, nomor pada garis dengan tabel di bawahnya (kelahiran bernomor 0 dan di urutan pertama), jalur utama, transisi waktu dan belum dibangun dibedakan, transisi turunan dihitung dari `derivedFrom` dan ditandai, sorotan jalur saat kursor di atas keadaan, dan geser serta zoom dengan ukuran pas saat dibuka.
- [ ] Modul kabel dapat dipakai tampilan lain tanpa menyalin kode, dan dites langsung (tidak ada persilangan tanpa jembatan, kabel tidak menembus kotak pada contoh yang diuji).

## Out of scope

Sequence dan diagram entity.
