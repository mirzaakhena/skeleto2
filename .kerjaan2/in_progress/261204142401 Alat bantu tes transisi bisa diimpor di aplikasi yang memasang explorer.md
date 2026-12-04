---
type: bug
priority: high
lane: standard
labels: []
blocked_by: []
related: [261204091907, 261204092302, 261204092304]
touches: []
created: 2026-12-04 14:24
---

## Background

Reviewer tiket 261204091907 (viewer tes langsung) menemukan cacat yang sudah ada sebelumnya: paket explorer hanya mengemas hasil build, tetapi alat bantu tes transisi (`assertTransition`, `assertCombination`) diekspor dari berkas sumber yang tidak ikut dikemas. Akibatnya, di aplikasi yang memasang Skeleto lewat skrip pemasangan, mengimpor alat bantu itu gagal dan tes transisi tidak bisa jalan sama sekali. Aturan tes perpindahan (UC-22), kerangka tes (UC-23), status "Terbukti" di halaman rencana, dan kalimat bisnis di viewer tes langsung semuanya bergantung padanya. Pemilik memutuskan (2026-12-04): "perbaiki", sebelum rilis 0.3.0.

## How to reproduce

1. Di folder kosong, pasang Skeleto lewat skrip pemasangan skill `skeleto`.
2. Tulis satu tes yang mengimpor alat bantu tes transisi dari paket explorer.
3. Jalankan tes itu: impornya gagal karena berkas yang ditunjuk paket tidak ada.

## Request

Di aplikasi yang memasang Skeleto lewat skrip pemasangan, alat bantu tes transisi bisa diimpor dan dipakai, dan tesnya menulis hasil yang dibaca viewer statis dan viewer tes langsung.

## Done when

- [ ] Di aplikasi baru yang dipasang lewat skrip pemasangan, tes yang memakai alat bantu tes transisi dan tes kombinasi berjalan dan lolos.
- [ ] Hasil tes itu terbaca di halaman rencana dan muncul sebagai kalimat bisnis di viewer tes langsung.
- [ ] Ada tes otomatis yang memasang paket dan benar-benar mengimpor alat bantu itu, sehingga cacat yang sama ketahuan bila muncul lagi.
- [ ] Typecheck, tes, dan build lulus.

## Out of scope

Menaikkan versi (tiket rilis); mengubah cara kerja alat bantu itu.
