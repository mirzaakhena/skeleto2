---
type: task
priority: low
lane: standard
labels: []
blocked_by: [261201203301]
related: []
touches: []
created: 2026-12-01 20:33
---

## Background

`docs/scenarios/kombinasi-*.md` di nukitu adalah katalog sekitar 60 kombinasi per peran (keadaan, apa yang dilihat, boleh atau ditolak, nasib uang). Pemilik memutuskan (TEMUAN.md bagian 21, butir 10): arah akhirnya tes yang dapat dijalankan, satu kombinasi satu tes, dibangun bertahap dari yang berisiko, sementara markdown menyusut. Belum diputuskan: bagaimana viewer membaca hasil tes (helper yang menegaskan sekaligus merekam, atau pembacaan statis).

## Request

Rancang pola tes kombinasi dan cara viewer membacanya, lalu buktikan pada contoh perpustakaan. Pilihan yang diajukan ke pemilik: helper `kombinasi({...})` yang menegaskan sekaligus menulis keluaran terstruktur yang dibaca viewer (butuh tes dijalankan), atau pembacaan statis nama dan isi tes.

## Done when

- [ ] Pemilik memilih cara viewer membaca hasil tes, dengan alasan tertulis.
- [ ] Pola tes (keadaan sebelum, kejadian, yang boleh dan ditolak, akibatnya) tertulis dan terbukti pada sedikitnya tiga kombinasi di contoh perpustakaan.
- [ ] Viewer menampilkan kombinasi itu per peran atau per keadaan, dibangkitkan dari hasil tes.
- [ ] Kolom tampilan layar (milik frontend) dinyatakan di luar cakupan di tulisan polanya.

## Out of scope

Memindahkan kombinasi nukitu satu per satu; menghapus berkas markdown di nukitu.
