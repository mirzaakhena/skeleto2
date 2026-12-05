---
type: task
priority: medium
lane: light
labels: []
blocked_by: []
related: []
touches: [explorer/src/view]
created: 2026-12-05 19:48
---

## Background

Di halaman Sequence, diagram sequence baru muncul di bagian bawah layar: ruang di atasnya habis untuk judul halaman, penjelasan, baris pilihan dan filter, judul use case, area, dan deskripsi use case yang panjang; kanvas diagram sendiri pendek secara vertikal dan tampil kecil (sekitar 32%). Pemilik (2026-12-05): "sequence diagram sebagai menu utamanya malah rendah prioritasnya. Sedangkan saya ingin melakukan zoom, drag secara bebas."

## Request

Diagram sequence menjadi bagian utama halaman: begitu halaman dibuka, diagram sudah terlihat dan mengisi sebagian besar tinggi layar, dengan zoom dan geser bebas. Judul, penjelasan halaman, dan deskripsi use case diringkas atau bisa dilipat dan tidak mendorong diagram ke bawah; baris pilihan use case dan filter tetap mudah dijangkau. Ada cara memperbesar diagram ke seluruh layar.

## Done when

- [ ] Pada layar laptop sekitar 1280×800, saat halaman dibuka, bagian atas diagram terlihat tanpa menggulir dan kanvasnya mengisi sisa tinggi layar (tidak ada kanvas pendek dengan ruang kosong di bawahnya).
- [ ] Penjelasan halaman dan deskripsi use case tidak lagi menghabiskan ruang di atas diagram: diringkas menjadi satu baris atau dilipat dan bisa dibuka dengan satu klik.
- [ ] Pilihan use case (sebelumnya, daftar, berikutnya), Filter, dan pilihan tampilan tetap ada dan mudah dijangkau.
- [ ] Zoom (tombol, roda atau pinch) dan geser dengan seret bekerja bebas di seluruh kanvas; ada tombol layar penuh (atau setara) yang membuat diagram memakai seluruh jendela, dan bisa kembali.
- [ ] Ukuran awal diagram terbaca (tidak dipaksa muat seluruhnya kalau hasilnya terlalu kecil); tombol "fit" tetap ada.
- [ ] Tautan langsung ke satu use case (`sequence.html#nama`) tetap membuka use case itu.
- [ ] Tes HTML hasil build diperbarui; `npm run typecheck`, `npm test`, `npm run build` lulus.
- [ ] (owner) Pemilik mencoba halaman Sequence untuk Nukitu di peramban, tema terang dan gelap.
