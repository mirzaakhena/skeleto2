---
type: task
priority: medium
lane: light
labels: []
blocked_by: []
related: []
touches: [explorer/src/view]
created: 2026-12-04 18:49
---

## Background

Halaman Components menggambar semua use case aplikasi dalam satu diagram (kolom Actors, Use cases, Gateways, Outside systems) dengan geser dan zoom, serta panel peringkat gateway dan use case di sampingnya. Pada aplikasi nyata dengan 137 use case, diagram harus diperkecil sampai sekitar 21% supaya muat, sehingga setiap kotak tidak terbaca dan garis menumpuk. Pemilik menyukai bentuk diagramnya tetapi ingin semuanya terlihat dan tetap rapi. Usulan yang disetujui pemilik (2026-12-04): "Soal halaman component, boleh ditampilkan per area." Area adalah folder di bawah `usecase/`, yang juga dipakai halaman Areas.

## Request

Halaman Components punya satu tab per area (gaya tab seperti halaman Queue dan Areas, dikelompokkan atau diurutkan menurut kelas Core, Supporting, Generic). Tiap tab menggambar diagram yang sama bentuknya, tetapi hanya berisi use case area itu, beserta aktor, gateway, dan sistem luar yang terhubung dengannya, sehingga terbaca tanpa harus memperkecil. Gateway yang juga dipakai area lain menyebut area-area itu. Panel peringkat menyesuaikan area yang sedang dibuka. Bentuk kotak, garis, dan cara menyorot tetap seperti sekarang.

## Done when

- [ ] Halaman Components punya satu tab per area, berlabel nama area dan jumlah use case-nya; urutannya mengikuti kelas (Core, lalu Supporting, lalu Generic).
- [ ] Tiap tab hanya menggambar use case di area itu, ditambah aktor, gateway, dan sistem luar yang terhubung dengan use case tersebut.
- [ ] Pada tampilan awal, kotak di tab area berukuran wajar (sekitar belasan use case) terbaca tanpa harus memperbesar.
- [ ] Gateway yang dipakai use case dari area lain menyebut area-area lain itu, supaya ketergantungan antarardea tetap terlihat.
- [ ] Use case yang tidak berada di area mana pun tetap tampil di satu tab tambahan, yang hanya muncul kalau ada isinya.
- [ ] Panel peringkat (gateway paling banyak dipakai, use case dengan gateway terbanyak, dan seterusnya) dihitung untuk area yang sedang dibuka.
- [ ] Menyorot gateway, aktor, atau sistem luar dengan klik, klik use case untuk membuka sequence-nya, serta geser dan zoom tetap bekerja di setiap tab; tautan langsung ke satu area (`components.html#nama-area`) membuka tab-nya.
- [ ] Tes HTML hasil build diperbarui; `npm run typecheck`, `npm test`, `npm run build` lulus.
- [ ] (owner) Pemilik melihat halaman Components untuk Nukitu di peramban, tema terang dan gelap.
