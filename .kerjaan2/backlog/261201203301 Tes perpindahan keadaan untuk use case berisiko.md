---
type: task
priority: low
lane: standard
labels: []
blocked_by: [261201211201]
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

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] How is a use case marked risky? Options: (a) key "risk": true in the @UseCase JSON; (b) inferred from names or entities; (c) a list kept in a test file. Recommended: (a), no new marker and check can count it.
  → Option (a) (owner, 2026-12-02): a risky use case is marked by the key "risk": true in its @UseCase JSON; no new marker, and check can count risky use cases without a transition test. The known-key list for @UseCase gains 'risk'. (owner, 2026-12-02)
- Q2 [answered] Shape of a transition test and how the explorer learns one exists? Options: (a) a helper exported by the explorer that runs the use case on in-memory gateways, asserts before/after against the marker and records a structured result file the viewer reads; (b) static reading of test names. Recommended: (a), and decide it together with 261201203302 Q1 so both use one mechanism.
  → Option (a) (owner, 2026-12-02): the explorer exports a test helper that runs the use case on in-memory gateways, asserts before/after against the marker and writes a structured result file the viewer reads; tests run before build. Decide together with 261201203302 Q1 so both use one mechanism. (owner, 2026-12-02)
