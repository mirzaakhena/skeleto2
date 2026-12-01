---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201211203]
related: []
touches: [explorer/]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133005 (kerangka, navigasi, indeks, antrean), 261201211203 (peta keadaan dan kabel bersama), 261201211204 (sequence), 261201211205 (diagram entity). Lanjutan tiket pembaca kode dan pemeriksaan (261201133003): tampilan viewer baru dibangun dari kode saja, tanpa peta JSON tulis tangan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Prototipe itu sudah memuat semua tampilan di bawah dan keputusan desainnya tercatat di TEMUAN.md bagian 21, butir 9 sampai 20.

## Request

Tampilan diagram entity dan kartu entity, memakai modul kabel dari tiket 261201211203.

## Done when

- [ ] Diagram entity: satu kartu entity tampil sekali, dipilih dari menu Entity di bilah navigasi, dari pemilih, atau dengan mengeklik isi kotaknya di diagram; kotak berisi field dengan kabel keluar dari baris `@Ref`, kotak berlapis dengan urutan yang dicari agar jembatan paling sedikit dan tidak bergeser saat melipat, bisa dilipat, nama tipe nilai dengan tooltip nilainya, bagian "Tipe nilai", aturan yang dijaga, keadaan yang dimiliki, dan siapa yang merujuk.

## Out of scope

Peta keadaan dan sequence.
