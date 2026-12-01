---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261201133003]
related: []
touches: []
created: 2026-12-01 13:30
---

## Background

Lanjutan tiket pembaca kode dan pemeriksaan (261201133003): tampilan viewer baru dibangun dari kode saja, tanpa peta JSON tulis tangan. Prototipe acuannya ada di repo `~/Workspace/skeleto-lab` (folder `viewer/`: `read.mjs`, `wires.mjs`, `diagram.mjs`, `state-map.mjs`, `entity-view.mjs`, `sequence-view.mjs`, `queue-view.mjs`, `build.mjs`), bersama contoh perpustakaan di `src/`. Prototipe itu sudah memuat semua tampilan di bawah dan keputusan desainnya tercatat di TEMUAN.md bagian 21, butir 9 sampai 20.

## Request

Perintah `build` di `explorer/` menghasilkan satu viewer berisi: indeks, antrean menunggu pemilik, diagram entity, peta keadaan per tipe keadaan, dan sequence per use case, semuanya dibaca dari kode dan dapat dibuka lewat server statis biasa.

## Done when

- [ ] Peta keadaan: kolom dari `phases` (atau dari jarak keadaan awal), kabel tegak lurus bersudut membulat dengan jembatan di persilangan, nomor pada garis dengan tabel di bawahnya (kelahiran bernomor 0 dan di urutan pertama), jalur utama, transisi waktu dan belum dibangun dibedakan, transisi turunan dihitung dari `derivedFrom` dan ditandai, sorotan jalur saat kursor di atas keadaan, dan geser serta zoom dengan ukuran pas saat dibuka.
- [ ] Diagram entity: satu kartu entity tampil sekali, dipilih dari menu Entity di bilah navigasi, dari pemilih, atau dengan mengeklik isi kotaknya di diagram; kotak berisi field dengan kabel keluar dari baris `@Ref`, kotak berlapis dengan urutan yang dicari agar jembatan paling sedikit dan tidak bergeser saat melipat, bisa dilipat, nama tipe nilai dengan tooltip nilainya, bagian "Tipe nilai", aturan yang dijaga, keadaan yang dimiliki, dan siapa yang merujuk.
- [ ] Sequence: alur di dalam use case mengikuti `if`/`else`, `for`/`while`, `try`/`catch`, `switch`, `throw`, `continue`/`break`, panggilan gateway dan fungsi domain (dapat disembunyikan), dengan kata-kata dari komentar `// Step:`; satu use case tampil sekali, dipilih dari menu Sequence di bilah navigasi yang dikelompokkan per aktor (juga lewat tombol sebelumnya dan berikutnya serta pemilih), sehingga tidak perlu menggulir panjang; penyaring menurut aktor, entity, keadaan, sistem luar, status, dan teks ada di panel lipat "Saring" (menampilkan jumlah penyaring yang aktif) dan menentukan yang bisa dipilih; geser dan zoom.
- [ ] Antrean menunggu pemilik: celah terbuka, asumsi, rekomendasi, kerangka `Planned`, jalan pintas, dan keputusan beserta tempat yang merujuknya, dengan umur dari id.
- [ ] Indeks: kartu setiap tampilan dan daftar use case per aktor.
- [ ] Navigasi: setiap halaman punya bilah tetap di atas yang menaut ke semua tampilan (indeks, antrean, entity, sequence, setiap peta keadaan) dan menandai halaman yang sedang dibuka, sehingga berpindah antartampilan tidak bergantung pada tombol Back peramban; tautan antartampilan (dari entity ke keadaannya, dari indeks ke use case) tetap ada.
- [ ] Seluruh tampilan berjalan pada contoh perpustakaan dan pada satu contoh kedua yang lebih kecil di dalam tes; hasilnya diperiksa dengan tes terhadap data yang dihasilkan, bukan tangkapan layar.
- [ ] Mendukung terang dan gelap serta layar sempit (bilah navigasi dan panel membungkus tanpa memotong), diperiksa pada kedua tema dan pada lebar telepon, dan tidak memuat sumber daya dari luar.
- [ ] Halaman Antrean memakai pola yang sama dengan halaman lain (bagian bertab atau menu), bukan satu halaman panjang berisi lima tabel.
- [ ] Tidak ada dukungan untuk peta skenario JSON atau format lama.

## Out of scope

Pola `Promise.all` dan `.map` di dalam use case; tampilan tes kombinasi; alat untuk agent (cari dan ubah entity); penerapan pada aplikasi nukitu.
