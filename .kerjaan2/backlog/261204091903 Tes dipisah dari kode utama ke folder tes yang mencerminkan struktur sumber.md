---
type: feature
priority: high
lane: standard
labels: []
blocked_by: []
related: [261204091906]
touches: []
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Aturan sekarang menaruh tes use case di sebelah berkasnya (`<use case snake>.test.ts`, KOM-8 di dokumen teknis komponen dan aturan berkas tes di konsep use case). Pemilik terganggu oleh "ledakan" jumlah berkas di folder sumber karena tes berdampingan dengan kode. Keputusan: tes dipisah dari kode utama. Usulan bentuk yang disepakati: folder tes yang mencerminkan folder sumber persis, misalnya `src/usecase/contract/contract_accept.ts` dan `test/usecase/contract/contract_accept.test.ts`, supaya hubungan kode dan tes tetap bisa ditebak mesin tanpa konfigurasi. `check` bisa menolak tes yatim (tes tanpa berkas sumber pasangannya).

## Request

Tes aplikasi berada di folder tes terpisah yang mencerminkan folder sumber, hubungan tes dan kodenya bisa ditebak tanpa konfigurasi, dan tes yang tidak punya pasangan ditolak pemeriksaan.

## Done when

- [ ] (owner) Kalimat aturan baru tentang letak tes disetujui pemilik, menggantikan aturan "di sebelahnya".
- [ ] Semua dokumen praktik, skill, dan agent yang menyebut letak tes diselaraskan, termasuk tabel letak berkas dan tabel nama use case.
- [ ] `check` explorer menolak tes yatim dan menyebut berkasnya, dengan tes.
- [ ] Fitur explorer yang memasangkan tes dengan use case (bila ada) membaca letak baru.
- [ ] Contoh aplikasi di repo mengikuti letak baru dan tetap lulus.
- [ ] Keputusan tercatat di TEMUAN.md; versi plugin dinaikkan; typecheck, tes, dan build lulus.

## Out of scope

Letak tes inti Skeleto sendiri (sudah di folder tes).
