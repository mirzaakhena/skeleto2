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

Halaman Complexity menampilkan tabel use case dengan ukuran kerumitannya, bisa diurutkan per kolom. Pemilik (2026-12-05): "Pada Complexity tolong tambahkan kolom Area. Karena saya ingin tahu area mana yang cukup kompleks." Area adalah folder di bawah `usecase/`, yang juga dipakai halaman Areas dan Plan.

## Request

Tabel di halaman Complexity punya kolom Area (nama area use case itu, dengan kelasnya Core, Supporting, atau Generic), yang bisa diurutkan seperti kolom lain, supaya pemilik bisa melihat area mana yang kompleks.

## Done when

- [ ] Tabel Complexity punya kolom Area yang menyebut area setiap use case dan kelasnya; use case tanpa area ditandai jelas.
- [ ] Kolom Area bisa diurutkan seperti kolom lain, sehingga use case satu area berkumpul.
- [ ] Nama area tertaut ke area itu di halaman Areas.
- [ ] Tes HTML hasil build diperbarui; `npm run typecheck`, `npm test`, `npm run build` lulus.
- [ ] (owner) Pemilik melihat halaman Complexity untuk Nukitu di peramban.
