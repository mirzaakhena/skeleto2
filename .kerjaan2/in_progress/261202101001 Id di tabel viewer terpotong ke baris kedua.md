---
type: bug
priority: medium
lane: light
labels: []
blocked_by: []
related: [261201133005]
touches: [explorer/]
created: 2026-12-02 10:10
---

## Background

Pemilik memeriksa viewer di browser (2026-12-02, pemeriksaan manual tiket 261201133005) dan menemukan kolom Id di tabel halaman Queue terlalu sempit: id 6 karakter seperti `MHE4PG` dan `YJ0W9V` patah ke baris kedua, satu karakter terakhir turun sendirian. Pemilik menyebutnya sangat tidak nyaman karena id adalah hal yang dicari dan disalin.

## How to reproduce

1. Di folder `explorer`, jalankan `npx tsx src/cli.ts build example <folder keluaran>`.
2. Buka `queue.html` di browser pada jendela selebar ponsel atau layar sempit.
3. Lihat tabel "Open gaps": id `MHE4PG` tampil `MHE4P` dan `G` di baris berikutnya.

## Request

Id di semua tabel viewer selalu tampil utuh dalam satu baris, pada lebar jendela berapa pun. Bila tabel terlalu lebar untuk layar, tabel bergulir di dalam kotaknya, bukan id yang dipatahkan.

## Done when

- [ ] Id 6 karakter di tabel halaman Queue (celah, asumsi, rekomendasi, keputusan) dan di halaman lain yang menampilkannya tidak pernah patah ke baris kedua, termasuk pada lebar ponsel; tes pada HTML hasil build memeriksa bahwa sel id tidak boleh dipatahkan.
- [ ] Tabel yang lebih lebar dari layar bergulir di dalam kotaknya sendiri, dan tidak ada lebar tetap baru.
- [ ] (owner) Di browser pada lebar ponsel, id tampil utuh dan tabel masih bisa dibaca.

## Out of scope

Mengubah susunan kolom atau isi tabel.
