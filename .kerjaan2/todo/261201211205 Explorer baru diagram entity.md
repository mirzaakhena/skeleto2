---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261201211203]
related: [261201211203]
touches: [explorer/]
created: 2026-12-01 21:12
---

## Background

Potongan dari tiket yang tadinya satu (dipecah atas persetujuan pemilik, 2026-12-01): 261201133005 (kerangka, navigasi, indeks, antrean), 261201211203 (peta keadaan dan kabel bersama), 261201211204 (sequence), 261201211205 (diagram entity). Lanjutan tiket pembaca kode dan pemeriksaan (261201133003): tampilan viewer baru dibangun dari kode saja, tanpa peta JSON tulis tangan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Prototipe itu sudah memuat semua tampilan di bawah dan keputusan desainnya tercatat di TEMUAN.md bagian 21, butir 9 sampai 20.

## Request

Tampilan diagram entity dan kartu entity, memakai modul kabel dari tiket 261201211203.

## Done when

- [ ] Diagram entity: satu kartu entity tampil sekali, dipilih dari menu Entity di bilah navigasi, dari pemilih, atau dengan mengeklik isi kotaknya di diagram; kotak berisi field dengan kabel keluar dari baris `@Ref`, memakai modul `wires` dari 261201211203 (tidak menyalin kodenya), kotak berlapis dengan urutan yang dicari agar jembatan paling sedikit dan tidak bergeser saat melipat, bisa dilipat.
- [ ] Kartu entity memuat: nama tipe nilai dengan tooltip nilainya, bagian "Value types", aturan yang dijaga (`@Entity` invariants), keadaan yang dimiliki (tautan ke peta keadaan), dan siapa yang merujuk.
- [ ] Tampilan ini adalah satu `View` yang ditambahkan ke daftar `VIEWS` di `explorer/src/build.ts` (kerangka, bilah navigasi, dan indeks tidak diubah selain itu); semua label berbahasa Inggris; statis, dibaca dari kode, aplikasi tidak pernah dinyalakan; teks yang memuat `(:<id>)` ditautkan lewat `linkify` bukan ditulis ulang; tidak ada URL eksternal dan tidak ada lebar tetap baru.
- [ ] Tes pada HTML hasil `build` untuk contoh perpustakaan dan satu contoh kedua yang lebih kecil: halaman ada, kedua skema warna ada, isi pokok (lihat baris di atas) ada; tanpa peramban tanpa kepala dan tanpa dependensi baru.
- [ ] (owner) Pemilik melihat hasilnya di peramban pada tema terang dan gelap dan pada lebar telepon.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.
## Out of scope

Peta keadaan dan sequence.

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Waits for 211203 (shared wires module); Done-when updated to landed shell
