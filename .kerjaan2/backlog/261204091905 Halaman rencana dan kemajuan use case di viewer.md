---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: []
related: [261204091904, 261201204107]
touches: []
created: 2026-12-04 09:19
---

## Background

Keputusan pemilik (2026-12-04), disampaikan lewat sesi "Desain aplikasi flash sale" atas nama pemilik. Pemilik menguji proses "dari kode frontend saja, agent membangun backend dengan aturan Skeleto" dengan Nukitu sebagai studi kasus: agent modeler sudah menghasilkan kerangka 32 entity dan 135 use case (semua Planned). Tujuan pemilik: pengembangan yang mudah, cepat, dan nyaman, dengan nol dokumen terpisah; dokumentasi menyatu dengan kode. Semua keputusan ini juga harus diketahui skill `skeleto` (dan skill tahap depan bila menyangkut tahap itu).

Pemilik ingin memantau rencana dan kemajuan dari viewer: halaman baru di viewer statis yang memuat semua use case diurutkan menurut fase pengerjaan (Core query, Core command, Supporting query, Supporting command, Generic; mudah ke sulit di dalam fase), dengan status Planned, dibangun, dan transisinya terbukti oleh tes. Dihitung dari kode setiap build, tidak ditulis tangan. Tiket 261201204107 (cakupan transisi yang sudah dan belum diuji) membahas sumber status tes yang sama.

## Request

Viewer statis punya halaman rencana dan kemajuan: semua use case menurut urutan fase, dengan status direncanakan, dibangun, dan transisi terbukti tes, dihitung dari kode setiap build.

## Done when

- [ ] Halaman menampilkan semua use case dalam urutan fase dan mudah ke sulit, sesuai aturan urutan pengerjaan.
- [ ] Setiap use case menampilkan status direncanakan, dibangun, atau transisinya terbukti tes, dihitung dari kode dan hasil tes tanpa konfigurasi.
- [ ] Ringkasan jumlah per fase dan per status terlihat di atas.
- [ ] Ditautkan dari bilah navigasi; mendukung terang dan gelap serta layar sempit.
- [ ] Dites pada contoh aplikasi.
- [ ] (owner) Pemilik mencoba halamannya pada kerangka Nukitu dan menyatakan kemajuannya terbaca.

## Out of scope

Viewer tes yang berjalan langsung (tiket terpisah).
