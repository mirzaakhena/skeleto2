---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261201133003]
related: []
touches: []
created: 2026-12-01 13:30
---

## Background

Arahan pemilik: semua viewer (entity, use case dan sequence, alur, state) dikerjakan di explorer, dibaca dari penanda di kode tanpa peta JSON tulis tangan. Aplikasi yang mengikuti konvensi Skeleto mendapat viewer gratis (TEMUAN.md bagian 21).

## Request

Explorer menampilkan, dari kode saja: peta keadaan per tipe `@State` (termasuk transisi waktu dan transisi dari use case, jalur utama tebal), sequence dari use case dan gateway, halaman entity (field, tipe, relasi `@Ref`, aturan `invariants`), daftar use case per aktor, judul dari baris pertama JSDoc, serta antrean asumsi dan rekomendasi yang menunggu pemilik. Kerangka bertanda `Planned` terlihat berbeda dari yang sudah jadi.

## Done when

- [ ] Dijalankan pada nukitu (setelah migrasi) atau aplikasi contoh, setiap tampilan tersusun hanya dari kode, tanpa `docs/scenarios`.
- [ ] Satu entity dengan dua tipe keadaan menampilkan dua peta keadaan.
- [ ] Use case dan entity yang tidak punya judul ditandai sebagai utang yang terhitung.
- [ ] Penelusuran dua arah: dari sebuah keputusan ke tempat yang merujuknya, dan dari sebuah entity ke keputusan yang melandasinya.
- [ ] Tampilan lama yang masih membaca peta JSON tidak dipertahankan (tanpa dukungan mundur).
- [ ] Setiap tampilan punya tes terhadap aplikasi contoh.

## Out of scope

Pembacaan hasil tes kombinasi; alat untuk agent.
