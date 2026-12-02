---
type: feature
priority: low
lane: standard
labels: []
blocked_by: [261201211204]
related: []
touches: []
created: 2026-12-01 20:41
---

## Background

Diusulkan sebagai tampilan tambahan untuk viewer baru (2026-12-01), dengan tujuan memperlihatkan kompleksitas backend dalam bentuk yang mudah dipahami, dibaca dari kode saja tanpa dokumen terpisah. Bentuk tampilan di prototipe `~/Workspace/skeleto-lab/viewer` (kabel `wires.mjs`, menu di bilah atas, satu item sekali tampil, geser dan zoom) menjadi acuannya. Pemilik belum memutuskan tiket ini dikerjakan atau dibatalkan; keputusannya belakangan. Pertanyaan umum untuk perubahan: "kalau saya ubah entity ini, use case mana yang terkena". Datanya sudah ada di penanda transisi dan panggilan fungsi domain.

## Request

Matriks dengan baris use case dan kolom entity (dikelompokkan dengan tipe keadaannya). Sel menunjukkan hubungan: melahirkan, menggerakkan keadaan, memanggil fungsi domain, atau hanya membaca lewat gateway. Menunjuk sel membuka sorotan baris dan kolom.

## Done when

- [ ] Hubungan dibedakan dan dijelaskan dalam legenda, dan hanya berasal dari penanda dan panggilan yang terbaca, tanpa tebakan.
- [ ] Entity tanpa use case yang melahirkannya, dan use case tanpa hubungan ke entity mana pun, ditandai.
- [ ] Klik sel membuka sequence use case atau kartu entity-nya.
- [ ] Dibaca dari kode saja, tanpa konfigurasi atau dokumen dari aplikasi, dan ditautkan dari bilah navigasi.
- [ ] Dites terhadap data yang dihasilkan pembaca pada contoh perpustakaan dan satu contoh kecil kedua.
- [ ] Mendukung terang dan gelap serta layar sempit.

## Out of scope

Membaca hubungan dari isi fungsi gateway (membaca atau menulis menurut nama metode).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Questions
- Q1 [answered] 'Only reads through a gateway': no marker says which entity a gateway serves, and the ticket forbids guessing. Options: (a) from entity type names in the gateway's parameter and return types; (b) drop that relation. Recommended: (a), it is read, not guessed.
  → Option (a) (owner, 2026-12-02): the relation 'only reads through a gateway' is read from the entity type names in the gateway's parameter and return types (read, not guessed). (owner, 2026-12-02)
