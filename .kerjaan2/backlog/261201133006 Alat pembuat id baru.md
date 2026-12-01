---
type: task
priority: medium
lane: light
labels: []
blocked_by: [261201133003]
related: []
touches: [explorer/]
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

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [blocking] Which fixed time zone? Options: UTC / Asia/Jakarta (UTC+7, no daylight saving). Recommended: UTC, the framework is public; choose Jakarta if you want ids to read as your local time like the board's ids.
- Q2 [blocking] Two calls in the same minute before the first id is written into code: how does the tool remember? Options: (a) an untracked state file in the application (e.g. under node_modules/.cache); (b) no memory, the caller asks for several ids at once ('id --count 3'). Either way two worktrees can still collide, caught later by check as a duplicate id. Recommended: (a) plus --count. And past sequence 99: move to the next minute.

## Decisions
- Lane light: one command and its tests inside explorer; needs only the package and the comment-marker reader
