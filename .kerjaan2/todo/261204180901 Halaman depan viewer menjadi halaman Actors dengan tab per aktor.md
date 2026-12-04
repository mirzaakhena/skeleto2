---
type: task
priority: medium
lane: light
labels: []
blocked_by: []
related: []
touches: [explorer/src/view]
created: 2026-12-04 18:09
---

## Background

Halaman depan viewer (index) sekarang memuat dua bagian: kotak-kotak "Views" yang menautkan ke setiap halaman lain, dan "Use cases by actor" yang berupa daftar bertingkat per aktor. Kotak "Views" sudah diwakili oleh bilah navigasi di atas setiap halaman, dan daftar per aktor memaksa pengguna menggulir jauh ke bawah untuk mencapai aktor berikutnya. Pemilik (2026-12-04): "Buang saja section `Views` karena sudah diwakili oleh navigation headers. Kemudian ganti Titlenya menjadi `Actors`. Ini akan menjadi view khusus actor saja"; "section `Usecase by actor` harusnya bisa dibuat tab saja sehingga user tidak perlu scroll ke bawah. dan isinya dibuat dalam bentuk tabel, jangan list. Dan sepertinya judulnya (`Usecase by actor`) juga tidak perlu lagi".

## Request

Halaman depan menjadi halaman khusus aktor bernama "Actors": tanpa kotak-kotak Views, tanpa judul "Use cases by actor", satu tab untuk setiap aktor (dengan jumlah use case-nya), dan isi tiap tab berupa tabel use case, bukan daftar. Tab mengikuti gaya tab yang sudah dipakai halaman Queue.

## Done when

- [ ] Halaman depan berjudul "Actors", juga di bilah navigasi dan judul tab peramban.
- [ ] Bagian "Views" dan judul "Use cases by actor" tidak ada lagi.
- [ ] Setiap aktor punya satu tab berlabel nama aktor dan jumlah use case-nya; memilih tab menampilkan use case aktor itu saja, tanpa menggulir ke bawah.
- [ ] Isi tab berupa tabel: setidaknya nama use case (tertaut ke sequence-nya kalau halaman itu ada) dan tanda "belum dibangun" untuk yang belum dibangun; kolom lain yang sudah terbaca dari kode boleh ditambahkan kalau membantu (misalnya area).
- [ ] Aplikasi tanpa use case tetap menampilkan pesan "No use case."
- [ ] Tes HTML hasil build diperbarui; `npm run typecheck`, `npm test`, `npm run build` lulus.
- [ ] (owner) Pemilik melihat halaman Actors di peramban, tema terang dan gelap.
