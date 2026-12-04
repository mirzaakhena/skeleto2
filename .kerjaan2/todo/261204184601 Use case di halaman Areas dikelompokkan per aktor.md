---
type: task
priority: medium
lane: light
labels: []
blocked_by: []
related: []
touches: [explorer/src/view]
created: 2026-12-04 18:46
---

## Background

Halaman Areas sekarang punya tab Core, Supporting, dan Generic; di setiap area ada daftar use case berurutan tanpa pengelompokan. Pemilik (2026-12-04): "Untuk halaman `explorer/areas.html` sudah bagus ditampilkan dalam list, tapi setiap list-nya juga ditampilkan dalam group by actor." Aktor use case sudah dibaca explorer (halaman Actors memakainya).

## Request

Di setiap area pada halaman Areas, daftar use case tetap berupa daftar, tetapi dikelompokkan per aktor: setiap kelompok berjudul nama aktor dengan jumlah use case-nya, lalu daftar use case aktor itu di area tersebut. Label aktor sama dengan yang dipakai halaman Actors.

## Done when

- [ ] Di setiap area, use case dikelompokkan per aktor; tiap kelompok diberi judul nama aktor dan jumlah use case-nya.
- [ ] Isi tiap kelompok tetap berupa daftar (bukan tabel), dengan tautan ke sequence dan tanda "belum dibangun" seperti sekarang.
- [ ] Nama aktor ditulis sama seperti di halaman Actors (termasuk "Anyone" dan "?" untuk aktor yang tidak tertulis); urutan kelompok sama dengan urutan tab di halaman Actors.
- [ ] Area tanpa use case tetap menampilkan pesan yang sama seperti sekarang.
- [ ] Tab Core, Supporting, Generic dan tautan langsung ke satu area tetap bekerja.
- [ ] Tes HTML hasil build diperbarui; `npm run typecheck`, `npm test`, `npm run build` lulus.
- [ ] (owner) Pemilik melihat halaman Areas di peramban, tema terang dan gelap.
