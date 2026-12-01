---
type: feature
priority: medium
lane: standard
labels: []
blocked_by: [261201103901, 261201133001]
related: []
touches: []
created: 2026-12-01 13:30
---

## Background

Inti Skeleto hanya memeriksa bentuk objek JSON (tiket 261201133001). Arti kunci, judul tampilan, dan rujukan antarbagian harus dijaga mesin, dan menurut keputusan pemilik tempatnya explorer, bukan inti (TEMUAN.md bagian 21, butir 4, 5, 9).

## Request

Perintah `check` di explorer memeriksa penanda dan rujukan di kode aplikasi mana pun yang mengikuti konvensi, tanpa berkas atau konfigurasi tambahan dari aplikasi: kunci dan nilai penanda `@UseCase` (`actor`, `transitions`) dan `@Gateway` (`system`), penanda `@Entity`, `@State`, `@Ref` di tipe, judul dari baris pertama JSDoc, rujukan antarbagian, dan id.

## Done when

- [ ] Kunci yang tidak dikenal di penanda (termasuk sisa `readTypeArguments`) dan use case tanpa `actor`, atau dengan `actor` berupa daftar, dilaporkan menyebut fungsinya.
- [ ] Keadaan yang disebut `transitions` tetapi tidak ada di tipe `@State` yang bersangkutan dilaporkan; keadaan yang tidak pernah dicapai atau tidak punya jalan keluar padahal bukan akhir dilaporkan.
- [ ] Anggota keadaan, entity, use case, dan gateway tanpa judul (baris pertama JSDoc), dengan judul berakhir titik, lebih dari sekitar 40 karakter, atau dua keadaan satu tipe berjudul sama dilaporkan sebagai kesalahan; field tanpa judul hanya peringatan.
- [ ] Rujukan `(<id>)` yang tidak punya `Decision`, `TechDebt`, atau `Assumption`, dan id ganda, dilaporkan; keputusan yang tidak dirujuk hanya dicatat.
- [ ] Asumsi dan rekomendasi yang masih terbuka dihitung dan ditampilkan sebagai antrean menunggu pemilik.
- [ ] Dijalankan pada aplikasi contoh yang mengikuti konvensi, tanpa satu berkas konfigurasi pun, hasilnya benar; setiap pemeriksaan punya tes.
- [ ] Pemeriksaan ini tidak menambah dependensi pada paket inti.

## Out of scope

Tampilan viewer (tiket tersendiri); alat pembuat id (tiket tersendiri).
