---
type: feature
priority: low
lane: standard
labels: []
blocked_by: []
related: [261204091905, 261201204107]
touches: []
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Pemilik ingin melihat apa yang sedang dites dan sudah sampai mana: viewer terpisah dari viewer statis (entity, use case, state), hanya terbuka selama tes berjalan. Usulan sumber event yang disepakati: reporter khusus node:test (mulai, lulus, gagal, durasi) tanpa menambah apa pun ke kode tes, ditambah event bermakna bisnis dari helper tes skeleto (`assertTransition`, `assertCombination`), misalnya "Contract: Searching ke Accepted terbukti". Pengirim menyebut ini butir paling besar.

## Request

Selama tes berjalan, pemilik bisa membuka viewer langsung yang menampilkan tes yang sedang berjalan, yang lulus dan gagal, durasinya, dan transisi bisnis yang terbukti, tanpa mengubah kode tes.

## Done when

- [ ] Reporter tes menghasilkan event mulai, lulus, gagal, dan durasi tanpa perubahan pada kode tes.
- [ ] Helper tes transisi dan kombinasi mengirim event bermakna bisnis yang tampil di viewer.
- [ ] Viewer hanya terbuka selama tes berjalan dan terpisah dari viewer statis.
- [ ] Dites pada contoh aplikasi.
- [ ] (owner) Pemilik menjalankan tes contoh aplikasi dan menyatakan kemajuan dan transisi yang terbukti terbaca langsung.

## Out of scope

Menyimpan riwayat jalannya tes.
