---
type: task
priority: low
lane: standard
labels: []
blocked_by: [261201133003]
related: []
touches: []
created: 2026-12-01 20:33
---

## Background

Penanda transisi (`@UseCase {"transitions": ...}`) hanya klaim: tidak ada penugasan status di kode untuk dicocokkan, sehingga penanda bisa berbohong tanpa ada yang tahu. Pemilik menyetujui penjagaan bertahap (TEMUAN.md bagian 21, butir 7): pemeriksaan statis di explorer dulu, lalu tes perpindahan wajib untuk use case berisiko (uang, saldo, pembayaran, pembatalan), sisanya reviewer. Pemeriksaan statisnya ada di tiket 261201133003; tiket ini mengerjakan bagian tes. Belum ada keputusan bagaimana sebuah use case ditandai berisiko dan bagaimana tes memeriksanya.

## Request

Rancang lalu buktikan penjagaan tes perpindahan: cara use case ditandai berisiko (tanpa decorator baru jika bisa), bentuk tes yang menjalankan use case dan membandingkan keadaan sebelum dan sesudah dengan penanda transisinya (termasuk keadaan turunan lewat `derivedFrom`), dan cara explorer menyatakan use case berisiko yang belum punya tes. Bentuknya diajukan ke pemilik sebelum dibangun.

## Done when

- [ ] Pemilik menyetujui tertulis: tanda berisiko, bentuk tes, dan cara explorer melaporkan use case berisiko tanpa tes.
- [ ] Aturannya tertulis di `docs/` dan `REVIEW_CHECKLIST.md` dengan tingkat Mesin atau Reviewer yang benar.
- [ ] Terbukti pada contoh perpustakaan: sedikitnya dua use case (mis. `ReturnBook`, `PayFine`) punya tes yang gagal bila perpindahan yang terjadi tidak sama dengan penandanya (diuji dengan mengubah salah satu).
- [ ] Explorer melaporkan use case berisiko tanpa tes pada contoh yang sengaja dikurangi.

## Out of scope

Penerapan pada nukitu; tes kombinasi (tiket 261201203302).
