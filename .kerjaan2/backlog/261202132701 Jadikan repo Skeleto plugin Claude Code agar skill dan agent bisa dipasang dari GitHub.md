---
type: task
priority: medium
lane: standard
labels: []
blocked_by: [261202130902, 261202130903]
related: [261202130903]
touches: [.claude-plugin/, README.md, test/]
created: 2026-12-02 13:27
---

## Background

Pemilik (2026-12-02) tidak ingin skill dan agent Skeleto hanya hidup di satu komputer; ia berencana menerbitkannya sebagai sumber terbuka dan ingin skill dan agent menjadi bagian dari Skeleto. Contohnya ada di repo `kerjaan2` miliknya: sebuah plugin Claude Code dengan `.claude-plugin/plugin.json` dan `marketplace.json`, folder `agents/`, dan folder `skills/`, yang dipasang dari GitHub tanpa menyalin berkas. Skeleto sekarang punya satu skill (`skills/skeleto`) yang dipasang dengan cara disalin, dan dua tiket sedang dirancang: skill tahap depan dan agent inferensi, keduanya diletakkan di `skills/` dan `agents/` di akar repo.

## Request

Jadikan repo ini plugin Claude Code: tambahkan `.claude-plugin/plugin.json` dan `marketplace.json` (nama, deskripsi, versi, pemilik, lisensi MIT), pastikan semua skill di `skills/` dan semua agent di `agents/` ikut terpasang sebagai bagian plugin, dan tuliskan di README (bahasa Inggris, untuk publik) cara memasangnya dari GitHub. Buktikan bahwa skill beserta tautan ke dokumen aturannya bekerja setelah plugin dipasang di tempat lain, dan jelaskan kapan paket `skeleto-explorer` (yang dipakai skill lewat perintah `check`, `build`, dan `id`) tersedia bagi pengguna luar.

## Done when

- [ ] `.claude-plugin/plugin.json` dan `.claude-plugin/marketplace.json` ada dengan isi yang sah (mengikuti bentuk yang dipakai repo `kerjaan2`), dan nama plugin sama dengan nama final yang diputuskan pemilik untuk Skeleto atau memakai nama kerja `skeleto` dengan catatan bahwa itu bisa berubah.
- [ ] Semua skill di `skills/` dan semua agent di `agents/` terdaftar atau ditemukan sebagai bagian plugin; tidak ada berkas yang harus disalin dengan tangan.
- [ ] Terbukti bahwa tautan skill ke `docs/`, `README.md`, dan `REVIEW_CHECKLIST.md` tetap bekerja setelah plugin dipasang di lokasi lain (misalnya dengan memasang ke folder sementara dan memeriksa bahwa tautan menuju berkas yang ada); bila tautan putus, diperbaiki dan dibuktikan lagi.
- [ ] README (bahasa Inggris) menjelaskan cara memasang plugin dari GitHub dan menyebut dengan jujur apa yang masih belum bisa dipakai pengguna luar (misalnya `skeleto-explorer` yang masih privat); tidak ada klaim yang belum benar.
- [ ] Ada tes yang memastikan berkas plugin sah dan semua skill dan agent yang ada tercakup; seluruh tes lulus.
- [ ] (owner) Memasang plugin dari repo ini di sesi baru dengan perintah pemasangan plugin, lalu skill dan agent muncul dan bisa dipakai.

## Out of scope

Menerbitkan `skeleto-explorer` ke npm; mengganti nama proyek; menerjemahkan isi skill ke bahasa Inggris.
