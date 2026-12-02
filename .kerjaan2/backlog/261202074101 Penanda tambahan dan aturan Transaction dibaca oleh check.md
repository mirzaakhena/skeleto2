---
type: task
priority: low
lane: standard
labels: []
blocked_by: []
related: [261201211201, 261201133003]
touches: []
created: 2026-12-02 07:41
---

## Background

Penanda tambahan seperti `@Transaction` dan `@Audit` hanya dicatat oleh inti; arti dan aturannya hidup di wrapper dan di dokumen praktik. Aturan UC-16 (use case yang menulis ditandai `@Transaction`, query tidak) saat ini hanya dijaga reviewer, karena tidak ada penanda yang menyatakan bahwa sebuah use case menulis. Explorer baru (261201133003) membaca penanda JSON dan penanda komentar, tetapi belum membaca penanda tambahan. Pemilik bertanya (2026-12-02) apakah ada hal lain selain transaksi yang lazim di praktik pemrograman umum, dan meminta satu tiket untuk membahasnya.

## Request

Rancang, dengan persetujuan pemilik, bagaimana `check` memperlakukan penanda tambahan: apakah ada daftar penanda tambahan yang sah, apakah aturan UC-16 bisa dijaga mesin (dan lewat petunjuk apa, karena tidak ada penanda "menulis"), dan penanda tambahan lain yang lazim di aplikasi bisnis mana yang layak punya aturan: otorisasi, audit, idempotensi, cache, rate limit, timeout dan coba ulang. Hasilnya keputusan tertulis dan, bila disetujui, pekerjaan implementasinya di tiket terpisah.

## Done when

- [ ] Pemilik menyetujui rancangan: penanda tambahan mana yang diatur, dan mana yang tetap hanya dicatat tanpa aturan.
- [ ] Keputusan tertulis di tempat yang dibaca setiap sesi berikutnya (`TEMUAN.md` dan dokumen praktik yang bersangkutan), termasuk nasib aturan UC-16 di `REVIEW_CHECKLIST.md` (tetap Reviewer atau naik ke Mesin, dan pemeriksaan mana yang menjaganya).
- [ ] Tiket implementasi untuk tiap aturan yang dinaikkan ke Mesin sudah dibuat dan menunjuk tiket `check` (261201211201).

## Out of scope

Menambah penanda baru ke inti; inti tetap hanya mencatat penanda tambahan.
