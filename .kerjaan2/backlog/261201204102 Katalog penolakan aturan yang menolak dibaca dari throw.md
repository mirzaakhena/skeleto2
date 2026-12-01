---
type: feature
priority: low
lane: standard
labels: []
blocked_by: [261201133005]
related: []
touches: []
created: 2026-12-01 20:41
---

## Background

Diusulkan sebagai tampilan tambahan untuk viewer baru (2026-12-01), dengan tujuan memperlihatkan kompleksitas backend dalam bentuk yang mudah dipahami, dibaca dari kode saja tanpa dokumen terpisah. Bentuk tampilan di prototipe `~/Workspace/skeleto-lab/viewer` (kabel `wires.mjs`, menu di bilah atas, satu item sekali tampil, geser dan zoom) menjadi acuannya. Pemilik belum memutuskan tiket ini dikerjakan atau dibatalkan; keputusannya belakangan. Saat peta skenario JSON dibuang, label penolakan bersyarat (di nukitu 116 buah) kehilangan rumahnya; sekarang penolakan ada di kode sebagai `throw`, dengan kata-kata dari `// Step:`.

## Request

Halaman daftar semua aturan yang menolak: tiap `throw` dengan kondisinya (judul dari `Step`, atau teks kodenya), use case dan entity yang bersangkutan, dan jenis galatnya bila ada. Dapat disaring menurut entity, aktor, dan teks, dan dapat dikelompokkan per entity atau per use case.

## Done when

- [ ] Setiap `throw` yang dapat dijangkau dari sebuah use case tampil sekali dengan kondisinya, tempatnya (`berkas:baris`), dan use case-nya.
- [ ] Kondisi tanpa `Step` ditandai sebagai peringatan "belum ada kata-kata bisnis" dengan jumlahnya.
- [ ] Klik sebuah aturan membuka sequence use case-nya pada cabang itu.
- [ ] Dibaca dari kode saja, tanpa konfigurasi atau dokumen dari aplikasi, dan ditautkan dari bilah navigasi.
- [ ] Dites terhadap data yang dihasilkan pembaca pada contoh perpustakaan dan satu contoh kecil kedua.
- [ ] Mendukung terang dan gelap serta layar sempit.

## Out of scope

Menelusuri `throw` di dalam fungsi domain (entity) yang dipanggil use case; boleh menjadi lanjutan.
