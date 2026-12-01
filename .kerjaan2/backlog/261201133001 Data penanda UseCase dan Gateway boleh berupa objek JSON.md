---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: []
related: []
touches: []
created: 2026-12-01 13:30
---

## Background

Keputusan pemilik 2026-12-01 (TEMUAN.md bagian 21, butir 3 dan 4): semua kebutuhan viewer ditulis sebagai data JSON di penanda yang sudah ada. Sekarang CLAUDE.md 4.4 menyatakan data apa pun di `@UseCase` dan `@Gateway` adalah kesalahan.

## Request

Penanda `@UseCase` dan `@Gateway` boleh tanpa data atau berisi satu objek JSON. Inti hanya memeriksa bentuknya; arti kunci di dalam objek dibaca dan dicek explorer, bukan inti. `@Config` dan `@Wrapper` tetap tanpa data. Data yang bukan objek JSON (teks, daftar, bilangan) tetap kesalahan yang menyebut fungsinya.

## Done when

- [ ] Penanda `@UseCase` dan `@Gateway` tanpa data, atau berisi satu objek JSON, diterima, dan objek itu tersedia di metadata komponen.
- [ ] `@UseCase`/`@Gateway` dengan data yang bukan objek JSON (teks biasa, daftar, bilangan) dihentikan saat startup dengan pesan yang menyebut fungsinya.
- [ ] `@Config` dan `@Wrapper` dengan data apa pun tetap dihentikan seperti sekarang.
- [ ] Setiap perubahan butir 4.4 punya tes; kesalahan tetap dilaporkan sebelum berkas aplikasi diimpor.
- [ ] CLAUDE.md 4.4 dan README ditulis ulang sesuai aturan baru, termasuk catatan bahwa penjaga sisa `{"readTypeArguments": true}` pindah ke explorer.
- [ ] `npm run typecheck`, `npm test`, dan `npm run build` lulus.
- [ ] Jumlah baris `src/` setelah perubahan dilaporkan di catatan penyerahan (sekarang 503, patokan sekitar 400; pengingat TEMUAN.md #1) dan ditanyakan ke pemilik, tidak menghentikan perubahan.

## Out of scope

Pembacaan arti kunci (`actor`, `transitions`, `system`): tiket explorer.
