---
type: task
priority: medium
lane: light
labels: []
blocked_by: [261201133003]
related: []
touches: []
created: 2026-12-01 13:30
---

## Background

Id celah, keputusan, asumsi, dan rekomendasi berformat `YYMMDDHHMM` + dua digit urutan (TEMUAN.md bagian 21, butir 6). Dua belas digit mudah salah ketik jika ditulis tangan.

## Request

Satu perintah di paket `explorer/` (tiket 261201133003) menghasilkan id baru: satu zona waktu tetap, urutan naik bila menit yang sama sudah dipakai, dan memeriksa bahwa id belum ada di kode aplikasi.

## Done when

- [ ] Perintah mencetak id berbentuk 12 digit yang sah dan tidak dipakai di kode.
- [ ] Dipanggil dua kali pada menit yang sama, dua id berbeda dengan urutan naik.
- [ ] Bila id sudah ada, perintah memilih urutan berikutnya dan tidak pernah mengulang.
- [ ] Zona waktu yang dipakai tertulis dan sama di setiap mesin.
- [ ] Ada tes untuk bentuk id, urutan, dan tabrakan.

## Out of scope

Alat untuk agent yang lebih luas (cari entity, ubah field).
