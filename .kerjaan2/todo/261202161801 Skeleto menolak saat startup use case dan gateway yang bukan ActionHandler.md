---
type: feature
priority: high
lane: strict
labels: []
blocked_by: [261202155703]
related: [261202155703]
touches: [src/, test/, CLAUDE.md, README.md]
created: 2026-12-02 16:18
---

## Background

Pemilik menetapkan (2026-12-02) bahwa `ActionHandler` adalah building block paling penting di Skeleto ("core of the core"): setiap use case dan setiap gateway WAJIB memakainya, bentuk buatan sendiri dilarang keras, dan Skeleto sendiri harus menolaknya saat startup, bukan hanya `check` di explorer. Sekarang inti hanya membaca nama tipe kembalian dan tidak tahu apakah tipe itu `ActionHandler<...>` atau bentuk lain. Pemilik menyetujui batas sempit (2026-12-02): inti boleh membaca satu hal tambahan, yaitu deklarasi alias dari tipe kembalian, hanya untuk memeriksa bahwa ia berbentuk `ActionHandler<...>`, dan tidak lebih (tetap tidak membaca isi Request atau Response, field, atau decorator di field). Ini mengubah prinsip `CLAUDE.md` bagian 2 ("hanya membaca nama, tidak pernah membuka definisi tipe") dengan satu pengecualian sempit, dan menambah satu kesalahan startup di 4.2. Lane strict karena ini inti dan kontrak perilaku yang dipercaya setiap pemakai; tidak ada kompatibilitas mundur untuk bentuk lama (keputusan pemilik: fitur yang dibuang hilang sepenuhnya).

## Request

Tambahkan di inti pemeriksaan: untuk setiap fungsi `@UseCase` dan `@Gateway`, tipe kembaliannya (yang namanya menjadi nama komponen) harus berupa alias yang dideklarasikan sebagai `ActionHandler<Request, Response>` (dengan dua argumen tipe), atau anotasi langsung `ActionHandler<Request, Response>`; selain itu adalah kesalahan startup yang menyebut fungsinya, nama tipe kembaliannya, dan apa deklarasinya. Alias yang dideklarasikan di berkas lain ditelusuri lewat impornya. Kesalahan dikumpulkan dan dilaporkan sekaligus bersama kesalahan lain, sebelum berkas aplikasi mana pun diimpor. `@Config` dan `@Wrapper` tidak terpengaruh. Perbarui `CLAUDE.md`, README, dan semua fixture tes inti ke bentuk yang benar.

## Done when

- [ ] Fungsi `@UseCase` atau `@Gateway` yang tipe kembaliannya bukan alias `ActionHandler<A, B>` (atau anotasi langsung `ActionHandler<A, B>`) menghentikan startup dengan satu `Error` bersama kesalahan lain, sebelum berkas aplikasi diimpor; pesannya menyebut fungsi, nama tipe kembalian, dan bentuk deklarasinya (mis. fungsi biasa, objek dengan banyak metode, atau alias lain); alias yang diimpor dari berkas lain ditelusuri, dan alias yang tidak bisa ditemukan juga dilaporkan.
- [ ] Inti tetap tidak membaca isi Request atau Response, field, atau decorator di field; hanya deklarasi alias dari tipe kembalian yang dibuka, dan satu-satunya yang diperiksa adalah bahwa ia `ActionHandler` dengan dua argumen; tes membuktikan batas ini (mis. isi tipe yang aneh tidak memengaruhi hasil).
- [ ] Ada tes untuk setiap bentuk yang ditolak (fungsi biasa, objek berbanyak metode, tipe inline, alias ke tipe lain, alias yang tidak ditemukan), untuk bentuk yang diterima (alias lokal, alias impor, anotasi langsung), dan tes bahwa kesalahan ini dilaporkan sebelum berkas diimpor dan bersama kesalahan lain; seluruh fixture tes inti dan contoh di README memakai `ActionHandler`.
- [ ] `CLAUDE.md` memuat kesalahan baru di 4.2 dengan tesnya, dan prinsip bagian 2 ditulis ulang dengan pengecualian sempit itu secara jelas; jumlah baris `src/` dicatat (patokan sekitar 400 hanyalah pengingat); README mendokumentasikan aturan dan pesan kesalahannya; `npm run typecheck`, `npm test`, dan `npm run build` lulus.
- [ ] (owner) Pemilik membaca kata-kata pengecualian di `CLAUDE.md` bagian 2 dan 4.2 dan menyetujuinya.

## Out of scope

Pemeriksaan di `check` explorer (tiket 261202155703); mengubah perilaku `@Config` dan `@Wrapper`; memeriksa isi atau kemurnian Request dan Response (aturan kontrak murni di `check`).

<!-- k2:record — written by k2 only; do not edit by hand -->

## Decisions
- Owner decision (2026-12-02): Skeleto itself must refuse, at startup, any use case or gateway that does not use ActionHandler; the core may read one extra thing, the declaration of the return type alias, only to check it is ActionHandler<...>, and nothing more.
- Stays behind 155703 (blocked_by kept): the core refusal copies the form the numbered rule defines; lane strict, owner line on CLAUDE.md wording
