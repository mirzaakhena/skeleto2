---
type: task
priority: medium
lane: light
labels: []
blocked_by: []
related: []
touches: [explorer/src/view]
created: 2026-12-04 18:09
---

## Background

Halaman Areas menampilkan semua area berurutan ke bawah, masing-masing dengan kelasnya (Core, Supporting, Generic), alasan, keputusan, dan daftar use case. Untuk melihat area Generic, pengguna harus menggulir melewati semua area lain. Pemilik (2026-12-04): "Seharusnya bisa ditampilkan juga sebagai masing-masing tab "Core", "Supporting", "Generic".

## Request

Halaman Areas punya tab Core, Supporting, dan Generic (dengan jumlah area di labelnya); tiap tab hanya menampilkan area berkelas itu. Area yang kelasnya belum ditulis atau tidak dikenal tetap terlihat di tab tersendiri, supaya tidak hilang dari pandangan. Gaya tab mengikuti halaman Queue.

## Done when

- [ ] Halaman Areas punya tab "Core", "Supporting", "Generic", masing-masing dengan jumlah area.
- [ ] Memilih tab hanya menampilkan area berkelas itu, dengan isi yang sama seperti sekarang (alasan, keputusan, use case).
- [ ] Area tanpa kelas atau dengan kelas tak dikenal tampil di tab tambahan (misalnya "No class"), yang hanya muncul kalau ada isinya.
- [ ] Tab kosong menyatakan bahwa belum ada area berkelas itu.
- [ ] Tautan langsung ke satu area (alamat halaman dengan `#nama-area`) membuka tab yang memuat area itu.
- [ ] Tes HTML hasil build diperbarui; `npm run typecheck`, `npm test`, `npm run build` lulus.
- [ ] (owner) Pemilik melihat halaman Areas di peramban, tema terang dan gelap.
